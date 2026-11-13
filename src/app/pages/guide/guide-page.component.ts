import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({selector:'app-guide-page',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./guide-page.component.html',styleUrl:'./guide-page.component.scss'})
export class GuidePageComponent {
 readonly portal='Teacher';
 readonly sections=[
  {
    "id": "getting-started",
    "title": "Your teaching workspace",
    "intro": "Your portal connects you with the sessions assigned by the training office.",
    "steps": [
      "Use Dashboard for an overview and My sessions for the schedule.",
      "Search by course title, classroom or material name from the header. Ctrl / ⌘ K focuses search.",
      "Open the bell to review upcoming sessions, unrecorded attendance and materials shared in the last 30 days."
    ],
    "note": "Search results and updates are restricted to your assigned activity. Read status is stored in this browser.",
    "url": "/dashboard",
    "link": "Open dashboard"
  },
  {
    "id": "sessions",
    "title": "Start and complete a session",
    "intro": "Keep the training office informed of the session's progress.",
    "steps": [
      "Open My sessions and check the course, dates and venue.",
      "Review the course type, MQF Level, ECTS and Course Duration. These details are managed by the training office; programme duration is separate from the scheduled dates.",
      "Choose Start session when teaching begins and review the confirmation.",
      "Record attendance for all learners, then choose Mark completed and confirm."
    ],
    "note": "You cannot reopen a completed session from this portal. Contact the training office if a correction is needed.",
    "url": "/sessions",
    "link": "Open my sessions"
  },
  {
    "id": "attendance",
    "title": "Record learner attendance",
    "intro": "Use the attendance register for each assigned session.",
    "steps": [
      "Open Attendance to see your monthly calendar. Move between months, filter by session and select a date within a session's start and end dates.",
      "Open a learner's daily record and select Present, Absent or Excused, then In person or At home. Check-in, check-out and notes are optional; no signature is collected. Times are only valid for presence. Each date is saved separately; use Edit day or Archive to correct it.",
      "The calendar shows session date ranges, not automatically scheduled daily lessons. Only recorded dates count. Daily totals must respect the course duration and delivery split; presence on every planned day is required for a certificate.",
      "After completing the session, open a learner in the calendar register. With full daily presence, choose Generate certificate for the PDF only, or Generate & email to send it to the worker’s WAMAN email address after confirmation. An existing PDF can also be downloaded or emailed separately. Actions are limited to your assigned sessions. Email accepted means mail server acceptance, not confirmed inbox delivery. If delivery is unconfirmed, contact the training office; do not generate a duplicate certificate. Archival remains administrator-only.",
      "Save attendance for each learner. Registered means attendance has not yet been confirmed."
    ],
    "note": "Learner personal details cannot be edited here. If an issued certificate blocks an attendance correction, contact the training office.",
    "url": "/attendance",
    "link": "Open attendance"
  },
  {
    "id": "materials",
    "title": "Download teaching resources",
    "intro": "Resources are shared by the training office for your course or session.",
    "steps": [
      "Open Course materials or use the header search to find a file.",
      "Choose Download to save the available resource.",
      "If a file is unavailable or needs replacing, contact the training office."
    ],
    "note": "The teacher portal does not upload or edit course resources.",
    "url": "/materials",
    "link": "Open course materials"
  },
  {
    "id": "profile",
    "title": "Profile and account",
    "intro": "Keep your contact and professional details current.",
    "steps": [
      "Open My profile and choose Edit profile.",
      "Update your phone number and qualifications, then save the side panel.",
      "Use Log out when you finish."
    ],
    "note": "Your name, sign-in email and access password are managed by the training office. Contact them if you cannot sign in.",
    "url": "/profile",
    "link": "Open my profile"
  }
];
}
