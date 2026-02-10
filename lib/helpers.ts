// import all data
// import { attachments, audit_log, company, incidents, messages, reporting_page_config, secret_codes, users } from "@/lib/data";
import { incidents } from "@/lib/data";

// import types
// import type { Attachment, AuditLog, AuditLogMetadataJSON, Company, Incident, IncidentStatus, Message, ReportingPageConfig, NavItem, ReporterType, SecretCode, User } from "@/lib/types"

// get total incidents
export function getTotalIncidents (): number {
    return incidents.length;
}

// get open incidents
export function getTotalOpenIncidents (): number {
    return incidents.filter(({status}) => status !== "Closed").length;
    
}

// get overdue incidents
export function getTotalOverdueIncidents (): number {
    
    return incidents.filter(({deadline_at}) => {
        return new Date(deadline_at).getTime() < Date.now()
    }).length;
}

// get due soon
export function getTotalIncidentsDueSoon (days: number): number {
    
    let now = Date.now();
    const limit = now + days * 24 * 60 * 60 * 1000;

    return incidents.filter(({deadline_at}) => {
        const deadline = new Date(deadline_at).getTime();
        return deadline > now && deadline < limit;
    }).length;
}

// get avg resolution time
export function getAvgResolutionTime (): number {
    
    // get closed incidents
    const closed = incidents.filter(({closed_at}) => closed_at !== null);

    if (closed.length === 0) return 0;

    // get time taken to resolve all incidents
    const total_resoulution_time = closed.reduce((sum, incident) => {
        const created = new Date(incident.created_at).getTime();
        const closed = new Date(incident.closed_at!).getTime();
        return sum + (closed - created);
    }, 0);

    // divide total resolution time by total resolved cases
    const total_avg_microsecs = total_resoulution_time/closed.length;

    // convert to days and round
    return Math.round(total_avg_microsecs/(1000 * 60 * 60 * 24));

}

// get SLA complince
export function getSLACompliance (): number {
    // get closed incidents
    const closed = incidents.filter(({closed_at}) => closed_at !== null);

    if (closed.length === 0) return 0;

    // filter those that were closed before deadline
    const within_SLA = closed.filter(({deadline_at, closed_at}) => {
        const deadline = new Date(deadline_at).getTime();
        const closed = new Date(closed_at!).getTime();
        return closed <= deadline;
    }).length;

    // return percentage of SLA compliance
    return Math.round((within_SLA / closed.length) * 100);
}

// get chart data
export function getChartData () {
    return incidents.reduce((acc, incident) => {
        acc[incident.status]++;
        return acc;
    }, {
        New: 0,
        "In Review": 0,
        Investigation: 0,
        Resolved: 0,
        Closed: 0,
    } as Record<string, number>);
}