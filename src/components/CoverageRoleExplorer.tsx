import React, { useState } from 'react';
import {
  Globe, ShieldCheck,
  Layers, Zap
} from 'lucide-react';
import { playUiChime } from '../utils/audio';

interface RoleArea {
  id: string;
  name: string;
  type: 'Dispatch Role' | 'Permanent Role';
  pattern: string;
  engagement: string;
  setting: string;
  availability: string;
  typicalTasks: string[];
  categoryLabel: string;
  description: string;
  primaryUseCase: string;
}

/**
 * Coverage and role explorer. It explains how availability works — a related
 * engineer available in the area, confirmed per request — without claiming
 * blanket coverage, response times, or live status. The section id is kept
 * so existing links to this anchor keep working.
 */
const ROLE_AREAS: RoleArea[] = [
  {
    id: 'role-field-dispatch',
    name: 'Field Engineer Dispatch',
    type: 'Dispatch Role',
    pattern: 'Client states requirement → availability checked in the area → engineer attends onsite',
    engagement: 'Dispatch visit',
    setting: 'Onsite, US',
    availability: 'Confirmed per request',
    typicalTasks: ['Break-fix visits', 'Smart-hands tasks', 'Equipment swaps', 'Site IT checks'],
    categoryLabel: 'Dispatch Roles',
    description: 'The core MIHORA service, backed by a ready network of vetted dispatch engineers. You state the IT support requirement and site location, and MIHORA dispatches a related engineer who is available in the area.',
    primaryUseCase: 'Onsite IT issues and hands-on tasks that need a person at the site. Email dispatch@mihora.tech.'
  },
  {
    id: 'role-desktop-helpdesk',
    name: 'Desktop & Help Desk Support',
    type: 'Dispatch Role',
    pattern: 'Single visit, busy-period cover, or project staffing at stated sites',
    engagement: 'Dispatch or cover',
    setting: 'Onsite, US',
    availability: 'Confirmed per request',
    typicalTasks: ['Workstation troubleshooting', 'New-starter setup', 'Peripheral issues', 'Account & access help'],
    categoryLabel: 'IT Support',
    description: 'End-user support where the work happens. An engineer attends onsite for desktop and help-desk needs, or provides cover while demand is high.',
    primaryUseCase: 'Desktop and help-desk demand at a site. Email dispatch@mihora.tech or support@mihora.tech.'
  },
  {
    id: 'role-network-support',
    name: 'Network Support Staffing',
    type: 'Dispatch Role',
    pattern: 'Site connectivity task stated → related engineer dispatched under your direction',
    engagement: 'Dispatch visit',
    setting: 'Onsite, US',
    availability: 'Confirmed per request',
    typicalTasks: ['Connectivity checks', 'Port & patching tasks', 'Equipment checks', 'Smart-hands network tasks'],
    categoryLabel: 'IT Support',
    description: 'Hands-on network support at the site: checking connections and equipment, port and patching tasks, and smart-hands work guided by your team.',
    primaryUseCase: 'Site connectivity issues that need hands at the location. Email dispatch@mihora.tech.'
  },
  {
    id: 'role-permanent-placement',
    name: 'Permanent IT Placement',
    type: 'Permanent Role',
    pattern: 'Role brief stated → candidates matched → introductions coordinated',
    engagement: 'Permanent placement',
    setting: 'Client site, US',
    availability: 'Matched to role brief',
    typicalTasks: ['Desktop support roles', 'Help-desk roles', 'Network support roles', 'Field engineering roles'],
    categoryLabel: 'Permanent Roles',
    description: 'When support demand is ongoing, the requirement becomes a permanent role. Matching starts from the duties, location, working pattern, and must-have skills you state.',
    primaryUseCase: 'Long-term IT support and field engineering positions. Email hr@mihora.tech.'
  }
];

export function CoverageRoleExplorer() {
  const [selectedRoleId, setSelectedRoleId] = useState<string>('role-field-dispatch');
  const [comparingPermanent, setComparingPermanent] = useState<boolean>(false);

  const activeRole = ROLE_AREAS.find(r => r.id === selectedRoleId) || ROLE_AREAS[0];

  const toggleComparison = () => {
    playUiChime('click');
    setComparingPermanent(prev => !prev);
    playUiChime(comparingPermanent ? 'success' : 'action');
  };

  return (
    <section id="role-explorer" className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl border-b border-outline/20">
      <div className="max-w-7xl mx-auto space-y-space-lg">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md border-b border-outline/20 pb-space-md">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-lg text-primary font-mono text-xs font-bold uppercase tracking-widest border border-outline/30">
              <Globe size={13} className="text-secondary" />
              <span>UNITED STATES • AVAILABILITY CONFIRMED PER REQUEST</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg font-black uppercase text-on-surface tracking-tight">
              Coverage &amp; Role Explorer
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
              How MIHORA coverage works: you state the IT support requirement and site location, and MIHORA checks for a related engineer available in the area. No blanket coverage or response-time promise is made in advance.
            </p>
          </div>

          {/* Comparison Toggle Button */}
          <div className="shrink-0">
            <button
              id="btn-simulate-cable-cut"
              onClick={toggleComparison}
              className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer shadow-md active:scale-95 border ${
                comparingPermanent
                  ? 'bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20'
                  : 'bg-surface-container-highest border-outline/40 text-on-surface hover:border-primary/60'
              }`}
              title="Compare dispatched visits with permanent placement"
            >
              <Zap size={16} className={comparingPermanent ? 'text-amber-500' : 'text-primary'} />
              <span>{comparingPermanent ? 'BACK TO DISPATCH VIEW' : 'COMPARE PERMANENT PLACEMENT'}</span>
            </button>
          </div>
        </div>

        {/* Comparison Banner */}
        {comparingPermanent && (
          <div className="p-space-sm bg-amber-500/10 border border-amber-500/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-space-sm font-mono text-xs">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
              <div>
                <span className="text-amber-600 dark:text-amber-400 font-bold uppercase">
                  DISPATCH VS. PERMANENT:
                </span>
                <span className="text-on-surface-variant ml-2">
                  Dispatch fits a stated visit, cover period, or project. Permanent placement fits ongoing workload. Permanent roles are highlighted below.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-emerald-500 font-bold">DISPATCH: dispatch@mihora.tech</span>
              <span className="text-outline">•</span>
              <span className="text-emerald-500 font-bold">PERMANENT: hr@mihora.tech</span>
            </div>
          </div>
        )}

        {/* Role Selector Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-xs">
          {ROLE_AREAS.map((role) => {
            const isSelected = selectedRoleId === role.id;
            const isHighlighted = comparingPermanent && role.type === 'Permanent Role';

            return (
              <button
                key={role.id}
                id={`btn-route-${role.id}`}
                onClick={() => {
                  playUiChime('click');
                  setSelectedRoleId(role.id);
                }}
                className={`p-space-sm rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'bg-surface-container-highest border-primary shadow-md'
                    : 'bg-surface-container-lowest border-outline/20 hover:border-outline/40'
                } ${isHighlighted ? 'border-amber-500/60' : ''}`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                      role.type === 'Permanent Role'
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {role.type}
                    </span>
                    {isHighlighted && (
                      <span className="text-amber-500 font-bold uppercase">PERMANENT</span>
                    )}
                  </div>
                  <div className="font-headline-sm text-xs font-extrabold text-on-surface leading-tight">
                    {role.name}
                  </div>
                </div>

                <div className="font-mono text-[11px] text-outline flex items-center justify-between border-t border-outline/10 pt-1.5">
                  <span>{role.setting}</span>
                  <span className="text-on-surface font-semibold">{role.availability}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Role Deep-Dive Panel */}
        <div className="p-space-lg bg-surface-container-lowest rounded-2xl border border-outline/30 space-y-space-md shadow-sm">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm border-b border-outline/20 pb-space-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-secondary/10 text-secondary font-mono text-xs font-bold uppercase">
                  {activeRole.categoryLabel}
                </span>
                <span className="text-outline text-xs font-mono">• {activeRole.type}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-extrabold">
                {activeRole.name}
              </h3>
              <p className="font-mono text-xs text-primary font-semibold">
                {activeRole.pattern}
              </p>
            </div>

            {/* Role Summary Badges */}
            <div className="flex items-center gap-space-sm font-mono text-xs shrink-0">
              <div className="p-2.5 bg-surface-container rounded-xl border border-outline/20 text-center">
                <div className="text-[10px] text-outline uppercase font-bold">Engagement</div>
                <div className="text-base font-black text-on-surface">{activeRole.engagement}</div>
              </div>
              <div className="p-2.5 bg-surface-container rounded-xl border border-outline/20 text-center">
                <div className="text-[10px] text-outline uppercase font-bold">Setting</div>
                <div className="text-base font-black text-on-surface">{activeRole.setting}</div>
              </div>
              <div className="p-2.5 bg-surface-container rounded-xl border border-outline/20 text-center">
                <div className="text-[10px] text-outline uppercase font-bold">Availability</div>
                <div className="text-base font-black text-primary">{activeRole.availability}</div>
              </div>
            </div>
          </div>

          {/* Description & Use Case */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md font-body-sm text-body-sm text-on-surface-variant">
            <div className="space-y-2 p-space-sm bg-surface-container-low rounded-xl border border-outline/20">
              <div className="font-mono text-xs text-on-surface font-bold uppercase flex items-center gap-1.5">
                <Layers size={14} className="text-primary" />
                <span>HOW THIS ROLE AREA WORKS</span>
              </div>
              <p className="leading-relaxed">
                {activeRole.description}
              </p>
            </div>

            <div className="space-y-2 p-space-sm bg-surface-container-low rounded-xl border border-outline/20">
              <div className="font-mono text-xs text-on-surface font-bold uppercase flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-secondary" />
                <span>WHEN TO USE IT</span>
              </div>
              <p className="leading-relaxed">
                {activeRole.primaryUseCase}
              </p>
            </div>
          </div>

          {/* Typical Tasks */}
          <div className="space-y-2">
            <div className="font-mono text-xs text-outline font-bold uppercase">
              Typical Tasks &amp; Role Areas
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {activeRole.typicalTasks.map((task, i) => (
                <div
                  key={i}
                  className="px-3 py-2 bg-surface-container rounded-lg border border-outline/20 font-mono text-xs text-on-surface flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span className="truncate">{task}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
