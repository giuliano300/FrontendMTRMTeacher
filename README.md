# WAMAN MTRM teacher portal

Separate Angular frontend for the original WAMAN teachers. English interface, WAMAN palette, routed pages and page-specific styles.

## Local development

```powershell
npm ci
node node_modules/@angular/cli/bin/ng.js serve --host 127.0.0.1 --port 4202
```

API: http://127.0.0.1:5158/api. Start BackendMTRM first.

An administrator must enable Teachers > Portal access and set the teacher's password. No demo account is automatically created. The portal shows the signed-in teacher's real assigned sessions and rosters, attendance, learning materials and contact profile. Workers cannot be edited or deleted.

```powershell
npm run build
```

Development uses the local API on port 5158. Production builds replace src/environments/environment.ts and call https://mtrm-backend.waman.app/api; publish at https://mtrm-teacher.waman.app. See BackendMTRM/deployment/hosting/INSTALLATION.txt for IIS, CORS and server configuration.
"# FrontendMTRMTeacher" 
