import React, { useEffect, useRef } from 'react';
import { Tab } from '@material-ui/core';
import { decodeId, formatMessage, useGraphqlQuery } from '@openimis/fe-core';
import { injectIntl } from 'react-intl';

import BusinessMonitoringPanel from './BusinessMonitoringPanel';
import useSessionState from './util/useSessionState';
import messages from './translations/en.json';

const TAB = 'businessMonitoring';
const AVAILABLE = 'query BusinessMonitoringAvailable { businessMonitoringAvailable }';
const UUID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

function enrolmentUuid(enrolment) {
  const id = enrolment?.uuid ?? enrolment?.id;
  if (!id) return null;
  if (UUID.test(id)) return id;
  try {
    const decoded = decodeId(id);
    return UUID.test(decoded) ? decoded : null;
  } catch {
    return null;
  }
}

function MonitoringTabLabel({ intl, onChange, tabStyle, isSelected, value }) {
  const { data } = useGraphqlQuery(AVAILABLE);
  const available = data?.businessMonitoringAvailable === true;
  const route = window.location.pathname;
  const [restore, setRestore] = useSessionState(`businessMonitoring.tab:${route}`, false);
  const initialized = useRef(null);

  useEffect(() => {
    if (!available) return;
    if (initialized.current !== route) {
      initialized.current = route;
      if (restore && value !== TAB) onChange(null, TAB);
      return;
    }
    setRestore(value === TAB);
  }, [available, route, value]);

  return available ? (
    <Tab
      id="business-monitoring-tab"
      aria-controls="business-monitoring-panel"
      className={tabStyle(TAB)}
      selected={isSelected(TAB)}
      value={TAB}
      onChange={onChange}
      label={formatMessage(intl, 'businessMonitoring', 'tab')}
    />
  ) : null;
}

function MonitoringTabContent({ intl, groupBeneficiaries, beneficiary }) {
  const { data } = useGraphqlQuery(AVAILABLE);
  const enrolmentId = enrolmentUuid(groupBeneficiaries ?? beneficiary);
  if (!data?.businessMonitoringAvailable || !enrolmentId) return null;

  const enrolmentType = groupBeneficiaries ? 'GROUP' : 'INDIVIDUAL';
  return (
    <div id="business-monitoring-panel" role="tabpanel" aria-labelledby="business-monitoring-tab">
      <BusinessMonitoringPanel key={enrolmentId} intl={intl} enrolmentId={enrolmentId} enrolmentType={enrolmentType} />
    </div>
  );
}

const MonitoringTab = injectIntl(MonitoringTabLabel);
const MonitoringContent = injectIntl(MonitoringTabContent);

function MonitoringTabPanel({ value, ...props }) {
  return value === TAB ? <MonitoringContent {...props} /> : null;
}

export const BusinessMonitoringModule = (config) => ({
  translations: [{ key: 'en', messages }],
  'benefitPackage.TabPanel.label': [MonitoringTab],
  'benefitPackage.TabPanel.panel': [MonitoringTabPanel],
  ...config,
});
