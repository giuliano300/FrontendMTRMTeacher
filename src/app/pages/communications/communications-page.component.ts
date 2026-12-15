import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { TeacherDataService } from '../../core/teacher-data.service';
import { UiIconComponent } from '../../ui-icon.component';

@Component({selector:'app-communications-page',standalone:true,imports:[CommonModule,FormsModule,UiIconComponent],templateUrl:'./communications-page.component.html',styleUrl:'./communications-page.component.scss'})
export class CommunicationsPageComponent {
 private api=inject(ApiService);private route=inject(ActivatedRoute);private data=inject(TeacherDataService);
 items:any[]=[];sessions:any[]=[];templates:any[]=[];recipients:any[]=[];selected:Record<string,boolean>={};sessionId='';template='general';subject='';body='';loading=false;sending=false;error='';message='';status='';search='';
 async ngOnInit(){this.loading=true;try{const [history,templates]=await Promise.all([firstValueFrom(this.api.get<any>('/communications')),firstValueFrom(this.api.get<any[]>('/communications/templates')),this.data.load()]);this.items=history.items;this.templates=templates;this.sessions=this.data.dashboard.sessions;this.applyTemplate();const requested=this.route.snapshot.queryParamMap.get('session');if(requested){this.sessionId=requested;await this.loadRecipients();const worker=this.route.snapshot.queryParamMap.get('worker');if(worker)this.selected['worker:'+worker]=true;if(this.route.snapshot.queryParamMap.get('all')==='1')this.selectAll(true);}}catch{this.error='Communications could not be loaded.';}finally{this.loading=false;}}
 async refresh(){try{const result=await firstValueFrom(this.api.get<any>(`/communications?status=${encodeURIComponent(this.status)}&search=${encodeURIComponent(this.search)}`));this.items=result.items;}catch{this.error='Communication history could not be refreshed.';}}
 async loadRecipients(){this.recipients=[];this.selected={};if(!this.sessionId)return;try{const result=await firstValueFrom(this.api.get<any>('/communications/sessions/'+this.sessionId+'/recipients'));this.recipients=result.recipients;}catch{this.error='Recipients could not be loaded.';}}
 applyTemplate(){const item=this.templates.find(x=>x.code===this.template);if(item){this.subject=item.subject;this.body=item.body;}}
 selectAll(value:boolean){for(const item of this.recipients)if(item.validEmail)this.selected[item.type+':'+item.id]=value;}
 get selectedRecipients(){return this.recipients.filter(x=>this.selected[x.type+':'+x.id]);}
 async send(){const recipients=this.selectedRecipients;if(!recipients.length||!this.subject.trim()||!this.body.trim()){this.error='Select at least one learner and enter a subject and message.';return;}if(!confirm(`Send this communication to ${recipients.length} learner${recipients.length===1?'':'s'}?`))return;this.sending=true;this.error='';this.message='';try{const result=await firstValueFrom(this.api.post<any>('/communications',{subject:this.subject,body:this.body,sessionId:Number(this.sessionId),recipients:recipients.map(x=>({type:x.type,id:x.id}))}));this.message=`Communication queued for ${result.queued} learner${result.queued===1?'':'s'}.`+(result.failed?` ${result.failed} invalid address${result.failed===1?'':'es'} require review.`:'');this.selected={};await this.refresh();}catch(e:any){this.error=e?.error?.message||'The communication could not be queued.';}finally{this.sending=false;}}
 async retry(item:any){try{await firstValueFrom(this.api.post(`/communications/${item.id}/retry`,{}));this.message='Failed deliveries queued again.';await this.refresh();}catch(e:any){this.error=e?.error?.message||'The communication could not be retried.';}}
}
