import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { TeacherDataService } from '../../core/teacher-data.service';
import { UiIconComponent } from '../../ui-icon.component';
import { editPanel } from '../../core/editor-panel';
import { confirmAction } from '../../core/feedback-dialog';

type Cell={date:string;day:number;outside:boolean;today:boolean;events:any[]};
@Component({selector:'app-attendance-page',standalone:true,imports:[CommonModule,FormsModule,UiIconComponent],templateUrl:'./attendance-page.component.html',styleUrl:'./attendance-page.component.scss'})
export class AttendancePageComponent {
 private api=inject(ApiService);private route=inject(ActivatedRoute);private router=inject(Router);private data=inject(TeacherDataService);
 @ViewChild('dayPanel') panel!:ElementRef<HTMLDialogElement>;
 month=new Date(new Date().getFullYear(),new Date().getMonth(),1);today=this.key(new Date());selectedDate=this.today;
 cells:Cell[]=[];sessions:any[]=[];allSessions:any[]=[];days:any[]=[];filter='';loading=false;error='';message='';register:any=null;registerLoading=false;registerError='';selectedSession='';private request=0;private registerRequest=0;
 readonly week=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];readonly labels:Record<number,string>={2:'Present',3:'Absent',4:'Excused'};readonly modes:Record<number,string>={1:'In person',2:'At home'};
 key(date:Date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
 get monthLabel(){return this.month.toLocaleDateString('en-GB',{month:'long',year:'numeric'});}
 get visibleSessions(){return this.sessions.filter(s=>!this.filter||String(s.id)===this.filter);}
 get selectedEvents(){return this.visibleSessions.filter(s=>this.plannedDay(s,this.selectedDate));}
 get monthDays(){const prefix=this.key(this.month).slice(0,7);return this.days.filter(d=>d.date.startsWith(prefix)&&(!this.filter||String(d.sessionId)===this.filter));}
 get recorded(){return this.monthDays.reduce((n,d)=>n+d.recorded,0);}
 get present(){return this.monthDays.reduce((n,d)=>n+d.present,0);}
 get absent(){return this.monthDays.reduce((n,d)=>n+d.absent,0);}
 get activeSessions(){const prefix=this.key(this.month).slice(0,7);return this.visibleSessions.filter(s=>(s.days??[]).some((d:any)=>this.dayKey(d).startsWith(prefix))).length;}
 async ngOnInit(){try{this.api.get<{enabled:boolean}>('/certificates/delivery-settings').subscribe({next:r=>this.emailEnabled=r.enabled,error:()=>this.emailEnabled=false});await this.data.load();this.allSessions=this.data.dashboard.sessions;const id=this.route.snapshot.queryParamMap.get('session');const target=this.allSessions.find(s=>String(s.id)===id);if(target){this.filter=String(target.id);const first=[...(target.days??[])].sort((a:any,b:any)=>this.dayKey(a).localeCompare(this.dayKey(b)))[0];const date=this.dayKey(first);if(date){this.month=new Date(date.slice(0,7)+'-01T12:00:00');this.selectedDate=date;}}await this.load();}catch{this.error='The calendar could not be loaded. Please retry.';}}
 async load(){const ticket=++this.request;this.loading=true;this.error='';const first=new Date(this.month);first.setDate(1-((first.getDay()+6)%7));const end=new Date(first);end.setDate(end.getDate()+41);
  try{const result=await firstValueFrom(this.api.get<any>(`/training/attendance-calendar?from=${this.key(first)}&to=${this.key(end)}`));if(ticket!==this.request)return;this.sessions=result.sessions;this.days=result.days;this.build();}catch{if(ticket===this.request){this.error='The calendar could not be loaded. Please retry.';this.cells=[];this.sessions=[];this.days=[];}}finally{if(ticket===this.request)this.loading=false;}}
 private dayKey(day:any){return String(day?.date??day??'').slice(0,10);}
 plannedDay(session:any,date:string){return (session.days??[]).find((d:any)=>this.dayKey(d)===date);}
 async selectSession(){const target=this.allSessions.find(s=>String(s.id)===this.filter);if(!target){this.build();return;}const first=[...(target.days??[])].sort((a:any,b:any)=>this.dayKey(a).localeCompare(this.dayKey(b)))[0];const date=this.dayKey(first);if(!date){this.build();return;}this.month=new Date(date.slice(0,7)+'-01T12:00:00');this.selectedDate=date;await this.load();}
 canRecord(session:any,date:string){const day=this.plannedDay(session,date);return !!day&&new Date(`${day.date}T${day.startTime}`).getTime()<=Date.now();}
 build(){const first=new Date(this.month);first.setDate(1-((first.getDay()+6)%7));this.cells=Array.from({length:42},(_,i)=>{const d=new Date(first);d.setDate(d.getDate()+i);const date=this.key(d);return{date,day:d.getDate(),outside:d.getMonth()!==this.month.getMonth(),today:date===this.today,events:this.visibleSessions.filter(s=>this.plannedDay(s,date))};});}
 async move(delta:number){this.month=new Date(this.month.getFullYear(),this.month.getMonth()+delta,1);this.selectedDate=this.key(this.month);await this.load();}
 async goToday(){this.month=new Date(new Date().getFullYear(),new Date().getMonth(),1);this.selectedDate=this.today;await this.load();}
 summary(session:any,date:string){return this.days.find(d=>d.sessionId===session.id&&d.date===date);}
 tone(session:any,date:string){const s=this.summary(session,date);return !s?'pending':s.absent?'absent':s.recorded>=session.attendees&&s.present===s.recorded?'present':'partial';}
 selectDay(cell:Cell){this.selectedDate=cell.date;if(cell.events.length)this.open(cell.events[0],cell.date);}
 async open(session:any,date=this.selectedDate){this.selectedDate=date;this.selectedSession=String(session.id);this.register=null;this.registerError='';if(!this.panel.nativeElement.open)this.panel.nativeElement.showModal();await this.loadRegister();}
 private backdropPressed = false;
 private isOutsidePanel(event: MouseEvent): boolean {
  const panel = this.panel.nativeElement;
  const rect = panel.getBoundingClientRect();
  return event.target === panel && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
 }
 backdropDown(event: PointerEvent) { this.backdropPressed = this.isOutsidePanel(event); }
 backdropClick(event: MouseEvent) {
  if (this.backdropPressed && this.isOutsidePanel(event)) this.close();
  this.backdropPressed = false;
 }
 cancelPanel(event: Event) { event.preventDefault(); this.close(); }
 close(){
  if (this.certificateBusy) return;
  this.panel.nativeElement.close();
  ++this.registerRequest;
  this.registerLoading = false;
 }
 async loadRegister(){const ticket=++this.registerRequest;this.registerLoading=true;this.registerError='';try{const r=await firstValueFrom(this.api.get<any>(`/training/sessions/${this.selectedSession}/daily-attendance`));if(ticket===this.registerRequest)this.register=r;}catch{if(ticket===this.registerRequest){this.register=null;this.registerError='The daily register could not be loaded. Please retry.';}}finally{if(ticket===this.registerRequest)this.registerLoading=false;}}
 entry(item:any){return item.days.find((d:any)=>d.date===this.selectedDate);}
 certificateMessage(item:any){return item.certificateIssued?'Certificate issued':this.register?.session.status!=='Completed'?'Complete the session to issue certificates':!item.canIssueCertificate?'Presence is required on every planned day':'Ready to certify';}
 certificateBusy=false;
 emailEnabled=false;
 emailHint(item:any){return item.deliveryStatus==='Sent'?'Email accepted previously — resend remains available':item.deliveryStatus==='Failed'?'Previous delivery unconfirmed — retry remains available':!item.email?'No email address in WAMAN':!this.emailEnabled?'Email delivery is unavailable':'Recipient: '+item.email;}
 canEmail(item:any){return this.emailEnabled&&!!item.email;}
 async issueCertificate(item:any,sendEmail=false){
  if(this.certificateBusy||(!item.certificateId&&!item.canIssueCertificate)||(sendEmail&&!this.canEmail(item)))return;
  this.certificateBusy=true;this.panel.nativeElement.close();let certificateId=item.certificateId;let certificateNumber='';let sendAttempted=false;
  const label=sendEmail?(certificateId?'Email certificate':'Generate & email'):'Generate certificate';
  try{
   if(!certificateId){const entered=await editPanel({title:'Certificate number',eyebrow:'Teaching · Certification',icon:'course',description:'Enter the unique certificate reference before creating this individual certificate.',confirmText:'Continue',sections:[{title:'Certificate details',fields:[{name:'number',label:'Certificate number',required:true,full:true,placeholder:'Enter the unique certificate number',hint:'Maximum 50 characters. A used number cannot be reused.'}]}],save:async v=>{certificateNumber=v['number'];}});if(!entered)return;}
   const ok=await confirmAction({title:label+'?',eyebrow:'Teaching · Certificates',icon:'file',description:item.name+' · '+this.register.session.course,details:[{title:certificateId?'Existing certificate':'Certificate '+certificateNumber,description:certificateId?'The existing PDF will be attached. No duplicate certificate will be generated.':'A PDF certificate will be issued. Attendance will be protected from changes until an administrator archives the certificate.'},{title:sendEmail?'Send to '+item.email:'No email is sent',description:sendEmail?'The PDF will be emailed to the worker’s address registered in WAMAN. Mail server acceptance does not guarantee inbox delivery.':'You can download the PDF or email it separately after generation.'}],confirmText:label,action:async()=>{
    if(sendAttempted)throw {error:{message:'An email request has already been attempted. Close this confirmation and check the updated delivery status before continuing.'}};
    if(!certificateId){const result=await firstValueFrom(this.api.post<any>(`/certificates/issue/${item.id}`,{number:certificateNumber}));certificateId=result.id;}
    if(sendEmail){sendAttempted=true;try{await firstValueFrom(this.api.post(`/certificates/${certificateId}/send`,{}));}catch(error:any){throw {error:{message:'The certificate is saved and available to download. '+(error?.error?.message||'Email delivery could not be confirmed. Contact the training office before retrying.')}};}}
   }});if(ok)this.message=sendEmail?'Certificate email accepted by the mail server for '+item.name+'.':'Certificate generated for '+item.name+'.';
  }finally{await this.loadRegister();this.certificateBusy=false;this.panel.nativeElement.showModal();}
 }
 async downloadCertificate(item:any){if(this.certificateBusy||!item.certificateId)return;this.certificateBusy=true;this.registerError='';try{const blob=await firstValueFrom(this.api.download(`/certificates/${item.certificateId}/download`));const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=(item.certificateNumber||'MTRM-certificate')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch{this.registerError='The certificate could not be downloaded. Please retry.';}finally{this.certificateBusy=false;}}
 initials(name:string){return name.split(' ').filter(Boolean).slice(0,2).map(n=>n[0]).join('');}
 communicate(item:any){this.panel.nativeElement.close();void this.router.navigate(['/communications'],{queryParams:{session:this.selectedSession,worker:item.workerId}});}
 async record(item:any){const row=this.entry(item),session=this.register.session,date=this.selectedDate;const planned=this.plannedDay(session,date);if(!planned)return;
  if(!this.canRecord(session,date)){this.registerError='Attendance can be recorded only after the planned training day has started.';return;}
  const saved=await editPanel({title:row?'Edit daily attendance':'Record daily attendance',eyebrow:'Attendance · '+date,icon:'person',description:item.name+' · '+session.course+' · '+this.modes[planned.mode],confirmText:'Save day',sections:[{title:'Daily attendance',fields:[
   {name:'attendance',label:'Attendance',type:'select',required:true,value:row?.attendance,options:Object.entries(this.labels).map(([value,label])=>({value,label}))},
   {name:'checkIn',label:'Check-in',type:'time',value:row?.checkIn?.slice(0,5),hint:'Optional. Leave blank if no time is recorded.'},
   {name:'checkOut',label:'Check-out',type:'time',value:row?.checkOut?.slice(0,5),hint:'Optional. Times apply to present learners only.'},
   {name:'notes',label:'Notes',type:'textarea',value:row?.notes,full:true}
  ]}],save:v=>firstValueFrom(this.api.put(`/training/sessions/${session.id}/enrollments/${item.id}/daily-attendance`,{date,attendance:+v['attendance'],attendanceMode:planned.mode,checkIn:v['checkIn']?v['checkIn']+':00':null,checkOut:v['checkOut']?v['checkOut']+':00':null,notes:v['notes']||null}))});
  if(saved){this.message='Daily attendance saved for '+item.name+'.';await Promise.all([this.loadRegister(),this.load()]);}}
 async archive(item:any){const row=this.entry(item);if(!row)return;this.panel.nativeElement.close();try{const ok=await confirmAction({title:'Remove daily entry?',eyebrow:'Attendance · Review',icon:'alert',description:item.name+' · '+this.selectedDate,details:[{title:'Only this day',description:'This entry will be archived and the overall attendance recalculated. Other days and the worker record will not change.'}],confirmText:'Archive entry',action:()=>firstValueFrom(this.api.delete(`/training/sessions/${this.selectedSession}/enrollments/${item.id}/daily-attendance/${row.id}`))});if(ok)await Promise.all([this.loadRegister(),this.load()]);}finally{this.panel.nativeElement.showModal();}}
}
