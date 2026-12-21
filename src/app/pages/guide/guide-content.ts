export interface GuideSection { id:string; title:string; intro:string; steps:string[]; note:string; url:string; link:string; }
export const TEACHER_GUIDE_SECTIONS:GuideSection[] = [
 {id:'workspace',title:'Your teacher workspace',intro:'Use the portal only for sessions assigned to your teacher account.',steps:[
  'Dashboard summarises upcoming sessions, attendees and completed work.',
  'My sessions is the authoritative schedule; Attendance is the learner register; Course materials contains assigned resources.',
  'Use header search or Ctrl / Command + K to find an assigned course, classroom or material.',
  'Open the bell for upcoming sessions, missing attendance and recently shared resources.',
  'Read state is stored in this browser. A changed item can appear unread again.',
  'Use Log out when finished, especially on a shared computer.'
 ],note:'Search, updates and records are restricted to your assigned activity.',url:'/dashboard',link:'Open dashboard'},
 {id:'signin',title:'Sign-in and account safety',intro:'Teacher access is enabled and managed by the training office.',steps:[
  'Sign in with the exact teacher email and assigned password.',
  'If sign-in fails, confirm Portal access is enabled and the teacher record is active.',
  'Do not use an administrator login in the teacher portal.',
  'Never share the password or store it in an unapproved document.',
  'Ask the training office to set a replacement password when authorised; the existing password is not recoverable.',
  'Report whether a delay occurs before the error, after authentication or while Dashboard loads.'
 ],note:'Repeated attempts can be rate-limited. Wait before retrying and do not disclose credentials to support.',url:'/profile',link:'Open profile'},
 {id:'sessions',title:'Read and manage assigned sessions',intro:'Review programme, venue and learner information before delivery starts.',steps:[
  'Open My sessions and select the required session.',
  'Confirm course, date range, time, classroom, location and attendee count.',
  'Review course type, MQF Level, ECTS, total duration and in-person/home split.',
  'Contact the training office before teaching if master data or scheduling is wrong.',
  'Choose Start session when delivery begins and confirm the action.',
  'Record every expected learner day before choosing Mark completed.',
  'A completed session cannot be reopened by the teacher; request an authorised correction from the training office.'
 ],note:'Programme duration is separate from the visible start/end date range. Only recorded daily outcomes count.',url:'/sessions',link:'Open my sessions'},
 {id:'calendar',title:'Use the attendance calendar',intro:'Select the right month, session and training date before editing learners.',steps:[
  'Open Attendance and move to the month containing the assigned session.',
  'Filter by session when several assignments overlap.',
  'Select a date inside the session start/end range.',
  'The calendar shows the session range; it does not automatically create a lesson outcome for every date.',
  'Open the register and compare expected days with recorded days.',
  'Return to the same session after saving and verify the count changed as intended.'
 ],note:'Missing daily records do not count as presence and can prevent certificate eligibility.',url:'/attendance',link:'Open attendance'},
 {id:'record-day',title:'Record or correct a learner day',intro:'Each learner/date has one structured attendance outcome.',steps:[
  'Choose the learner and date, then open the daily record.',
  'Select Present, Absent or Excused.',
  'Select In person or At home according to the delivered mode.',
  'Enter check-in/check-out only for presence; add concise operational notes when needed.',
  'Save once and verify the displayed outcome.',
  'Use Edit day to correct an existing record or Archive to remove an unwanted day.',
  'Keep total recorded days and delivery modes within the course duration and split.',
  'If a certificate blocks correction, contact the training office to review and archive it first.'
 ],note:'No learner signature is collected in this workflow. Do not treat notes or session status as a substitute for the daily outcome.',url:'/attendance',link:'Open attendance register'},
 {id:'completion',title:'Complete a session safely',intro:'Completion confirms that teaching and register review are finished.',steps:[
  'Review every learner and every expected day.',
  'Investigate Registered or missing outcomes before completion.',
  'Confirm present-day totals and the in-person/home allocation.',
  'Resolve obvious data errors before certificates are issued.',
  'Choose Mark completed and read the confirmation carefully.',
  'After completion, contact the training office for structural corrections rather than creating a second session.'
 ],note:'Completed status alone does not make a learner certificate-eligible; complete daily presence is also required.',url:'/sessions',link:'Open my sessions'},
 {id:'certificates',title:'Generate, download and email certificates',intro:'Teachers can act only for eligible learners in their assigned sessions.',steps:[
  'Complete the session and verify the learner has full required daily presence.',
  'Open the learner in Attendance and review the certificate action.',
  'Enter the unique certificate number, then choose Generate certificate or Generate & email after confirming the worker address.',
  'Use Resend certificate when the learner reports that the first accepted email was not received.',
  'Download and inspect an existing PDF before sending when practical.',
  'Email accepted means the mail server accepted the request, not confirmed inbox delivery.',
  'Do not generate a duplicate when delivery is unconfirmed; contact the training office.',
  'Certificate archival remains administrator-only.'
 ],note:'Certificate numbers are entered manually and cannot be reused. Issued certificates protect the attendance evidence used to create them.',url:'/attendance',link:'Open eligible learners'},
 {id:'materials',title:'Find and download course materials',intro:'Only resources shared for your assigned course or session are visible.',steps:[
  'Open Course materials or use header search.',
  'Check title, filename, file type, size and update date.',
  'Choose Download and open the saved file before the session.',
  'Use the selected-resource banner when arriving from search, then Show all materials to clear it.',
  'Contact the training office when a file is missing, incorrect or outdated.',
  'Teachers cannot upload, edit or archive learning materials.'
 ],note:'Do not redistribute resources outside the authorised training context.',url:'/materials',link:'Open course materials'},
 {id:'communications',title:'Communicate with learners',intro:'Send private email communications only to learners enrolled in your assigned sessions.',steps:[
  'Open Communications or choose Email beside a learner in the attendance register.',
  'Select one of your sessions and the intended learners.',
  'Choose a template, review the subject and write only training-related information.',
  'Optionally schedule delivery for later and attach the session calendar.',
  'Confirm the recipient count before sending; every learner receives a separate email.',
  'Review Scheduled, Queued, Sent or Failed delivery status and cancel your scheduled messages if needed.',
  'Contact the training office to correct an invalid worker email in WAMAN.'
 ],note:'You cannot address external recipients, other teachers or learners outside your assigned sessions.',url:'/communications',link:'Open communications'},
 {id:'profile',title:'Profile and professional details',intro:'Keep permitted contact and qualification information current.',steps:[
  'Open My profile and review name, sign-in email, phone and qualifications.',
  'Choose Edit profile to update phone and qualifications.',
  'Save once and reopen the profile to confirm server values.',
  'Name, login email, password and portal access are controlled by the training office.',
  'Do not insert passwords, learner personal data or temporary support notes into qualifications.',
  'Log out after using a shared device.'
 ],note:'Contact the training office when a locked identity field is incorrect.',url:'/profile',link:'Open my profile'},
 {id:'teaching-checklist',title:'Teaching-day checklist',intro:'A repeatable sequence from preparation to completed records.',steps:[
  'Before delivery: confirm session, venue, dates, learner list and materials.',
  'At the start: choose Start session only for the correct assignment.',
  'During delivery: record each learner’s actual outcome and delivery mode for the selected date.',
  'After each day: verify saved totals and resolve missing records while facts are fresh.',
  'At session end: review all expected days and learner outcomes.',
  'Complete the session only after the register is accurate.',
  'Generate certificates only for eligible learners and investigate delivery separately.'
 ],note:'Do not postpone all register entry until after the course when daily facts may no longer be reliable.',url:'/dashboard',link:'Open dashboard'},
 {id:'troubleshooting',title:'Troubleshooting and support',intro:'Diagnose common issues without losing records or exposing credentials.',steps:[
  'No session: check My sessions and confirm the training office assigned your teacher record.',
  'No attendance date: confirm the selected month and session date range.',
  'Save blocked: read the message and check duration, delivery split, completion and certificate protection.',
  'No certificate action: confirm session completion and full daily presence.',
  'Material unavailable: record the title and session/course, then contact the training office.',
  'Slow login: record time, browser and whether the delay occurs before sign-in response or while Dashboard loads.',
  'Provide section, session ID, learner, selected date and exact error to support.',
  'Never send passwords, tokens or unnecessary learner personal data.'
 ],note:'A success confirmation is required before treating an operation as saved or sent.',url:'/guide',link:'Stay in the guide'}
];
