export function ProjectArt({ variant }: { variant: number }) {
  if (variant % 3 === 0) return <svg className="project-art" viewBox="0 0 360 150" fill="none" aria-hidden="true">
    <g stroke="#82b96b" strokeWidth="1.2" strokeLinejoin="round">
      {[0, 1, 2].map((n) => <g key={n} transform={`translate(0 ${(n - 1) * 19})`}>
        <path d="m180 28 65 31-65 32-65-32 65-31Z" fill="#203823"/>
        <path d="m115 59 65 32 65-32v8l-65 32-65-32v-8Z" fill="#172a1a"/>
        <path d="m180 91 0 8"/>
      </g>)}
      <path d="m154 59 26-13 26 13-26 13-26-13Z" stroke="#c5ff87" fill="#385b2c"/>
      <path d="M75 76h35m140 0h35M180 11v12m0 91v22" strokeDasharray="3 4"/>
    </g>
    <g fill="#c0ff83"><circle cx="75" cy="76" r="2.5"/><circle cx="285" cy="76" r="2.5"/></g>
  </svg>;
  if (variant % 3 === 1) {
    const nodes = [[111,75],[145,38],[147,111],[181,68],[215,31],[222,108],[253,69]];
    const edges = [[0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[2,5],[3,4],[3,5],[3,6],[4,6],[5,6]];
    return <svg className="project-art" viewBox="0 0 360 150" fill="none" aria-hidden="true">
      <g stroke="#7fb798" strokeWidth="1.1">{edges.map(([a,b]) => <path key={`${a}-${b}`} d={`M${nodes[a].join(" ")} L${nodes[b].join(" ")}`}/>)}</g>
      {nodes.map(([x,y], i) => <g key={i}><circle cx={x} cy={y} r={i === 3 ? 12 : 7} fill="#203a2a" stroke="#b4f583"/><circle cx={x} cy={y} r="2.5" fill="#b4f583"/></g>)}
    </svg>;
  }
  return <svg className="project-art" viewBox="0 0 360 150" fill="none" aria-hidden="true">
    <g stroke="#86ae72" strokeWidth="1.1">
      <path d="m105 99 75 35 75-35-75-35-75 35Z" fill="#1a2b1b"/>
      {[0,1,2,3].map((n) => <g key={n} transform={`translate(${n * 22 - 33} ${n * 10 - 15})`}>
        <path d="m133 83 15 7v22l-15-7V83Z" fill="#203a24"/>
        <path d="m133 83 15 7 14-7-15-7-14 7Z" fill="#3c5d30"/>
        <path d="m148 90 14-7v22l-14 7V90Z" fill="#29442a"/>
      </g>)}
      <path d="M103 55h32m91-12h31" strokeDasharray="3 4"/>
    </g>
  </svg>;
}
