import { Activity, Aperture, Cpu, Fingerprint, ScanLine, Waypoints } from 'lucide-react';

export function ProjectSignalDiagram({ monitoring }: { monitoring: boolean }) {
  const steps = monitoring
    ? [[Activity, 'Current'], [Cpu, 'ESP32'], [ScanLine, 'State']] as const
    : [[Aperture, 'Camera'], [Fingerprint, 'Landmarks'], [Waypoints, 'Joints']] as const;

  return (
    <div className="flex h-full min-h-44 flex-col justify-center gap-5 bg-[#0c1018] px-5 py-7 text-blue-300">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
        {monitoring ? 'Proposed sensing path' : 'Motion mapping'}
      </p>
      <div className="flex items-start">
        {steps.map(([Icon, label], index) => (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <Icon aria-hidden size={32} strokeWidth={1.25} />
              <span className="font-mono text-xs text-zinc-200">{label}</span>
            </div>
            {index < 2 && <div aria-hidden className="mx-2 mb-5 h-px flex-1 bg-blue-400/40" />}
          </div>
        ))}
      </div>
    </div>
  );
}
