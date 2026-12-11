# Business Monitoring frontend

Install this module in the Jobs Now and UMEP frontend hubs with the matching Business Monitoring backend. Keep it out of WORK/PWP hubs. It adds the Business Monitoring tab beside Grievances through the existing Benefit Package contribution points and checks access with the backend before showing the tab.


After publication, add the module to the Training hub's `openimis.json`, after Social Protection and other Benefit Package tabs. Use the release ref intended for that hub.

```json
{
  "name": "BusinessMonitoringModule",
  "npm": "@openimis/fe-business_monitoring@https://github.com/nlgfc2024/openimis-fe-business_monitoring_js#mw/develop"
}
```
