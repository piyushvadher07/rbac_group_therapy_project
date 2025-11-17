# Group Therapy Management - Scope of Work

## Overview
A Group Therapy Management System helps therapists and organisations run group therapy sessions, manage members, sessions, attendance, notes, and billing.

## User Types
- **Admin**: Full access. Manage users, therapists, groups and system settings.
- **Therapist (Editor equivalent)**: Can create and manage therapy groups, sessions, notes, and member progress.
- **Member (User equivalent)**: Can view available groups, join groups, view session schedule and personal progress.
- **Caregiver / Supervisor (optional)**: View-only access to member progress.

## Modules
1. **User & Role Management** (Admin)
   - CRUD users
   - Assign roles
   - Approve therapist registrations
2. **Group Management** (Therapist/Admin)
   - Create groups (name, description, capacity, eligibility)
   - Manage group membership (invite/approve)
3. **Session Scheduling**
   - Create sessions within a group (date/time, duration, location/online link)
   - Recurring sessions support
4. **Attendance & Notes**
   - Mark attendance per session
   - Therapist session notes, themes discussed, action points
   - Member-visible summaries (masked sensitive info)
5. **Progress Tracking**
   - Track member progress metrics (mood scores, assessment scores)
   - Exportable progress reports
6. **Billing & Payments** (optional)
   - Manage invoices, payments, insurance claims
7. **Notifications**
   - Email/SMS reminders for sessions, invitations, payment reminders
8. **Privacy & Security**
   - Role-based access, encrypted data, audit logs

## Workflows
- **Therapist creates a group** → therapist schedules sessions → members request to join → therapist approves → sessions run → therapist adds notes and marks attendance → progress updates for members.
- **Admin onboards therapist** → therapist creates therapy offerings → system admin manages billing and reports.

## Data Considerations
- Personally Identifiable Information (PII) must be stored encrypted where necessary.
- Session notes may contain sensitive clinical info — access strictly limited to therapists and admins.
