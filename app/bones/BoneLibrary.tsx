'use client';

import { useMemo, useState } from 'react';
import { BONE_DATABASE } from './bone-database';
import { STAGE_5_COMPLETION_REPORT } from './stage-5-completion-report';
import { STAGE_5_3_LANDMARK_RESEARCH_REPORT } from './stage-5-3-landmark-research-report';
import type { BoneLandmark, BoneRecord, ResearchField } from './types';

type Props = { onClose: () => void; onExplore: (boneName: string) => void };
const FIELD_LABELS: Array<[string, (b: BoneRecord) => ResearchField<unknown>]> = [
  ['Position & orientation', b => b.details.positionAndOrientation],
  ['Surfaces & borders', b => b.details.surfacesAndBorders],
  ['Processes, fossae, foramina & condyles', b => b.details.processesFossaeForaminaAndCondyles],
  ['Important landmarks', b => b.details.importantLandmarks],
  ['Muscle attachments', b => b.details.attachments.muscleAttachments],
  ['Ligament attachments', b => b.details.attachments.ligamentAttachments],
  ['Articulations', b => b.details.attachments.articulations],
  ['Joint names & types', b => b.details.attachments.jointNames],
  ['Blood supply', b => b.details.bloodSupply],
  ['Nerve relationships', b => b.details.nerveRelationships],
  ['Biomechanical functions', b => b.details.biomechanicalFunctions],
  ['Clinical anatomy', b => b.details.clinical.clinicalAnatomy],
  ['Common fractures & injuries', b => b.details.clinical.commonFracturesAndInjuries],
  ['Surgical anatomy', b => b.details.clinical.surgicalAnatomy],
  ['Physiotherapy relevance', b => b.details.clinical.physiotherapyRelevance],
];
const pretty = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(item => typeof item === 'string' ? item : item?.name ? item.name + (item.description ? ': ' + item.description : '') : String(item));
  return value == null ? [] : [String(value)];
};
function Field({ label, field }: { label: string; field: ResearchField<unknown> }) {
  return <section className="bone-field">
    <div className="bone-field-head"><h4>{label}</h4><span className={'bone-status status-' + field.status}>{field.status.replaceAll('-', ' ')}</span></div>
    {label === 'Important landmarks' && Array.isArray(field.value) && field.value.length > 0
      ? <div className="bone-landmark-list">{(field.value as BoneLandmark[]).map((landmark, i) => <article className="bone-landmark-item" key={landmark.id ?? landmark.name + i}>
          <h5>{landmark.name}{landmark.latinName ? <i> · {landmark.latinName}</i> : null}</h5>
          {landmark.description && <p>{landmark.description}</p>}
          {landmark.category && <p><b>Category:</b> {landmark.category.replaceAll("-", " ")}</p>}
          {landmark.boneSurfaceOrRegion && <p><b>Bone surface/region:</b> {landmark.boneSurfaceOrRegion}</p>}
          {landmark.exactLocation && <p><b>Exact location:</b> {landmark.exactLocation}</p>}
          {landmark.anatomicalOrientation && <p><b>Orientation:</b> {landmark.anatomicalOrientation}</p>}
          {landmark.relatedStructures?.length ? <p><b>Related structures:</b> {landmark.relatedStructures.join('; ')}</p> : null}
          {landmark.muscleAttachments?.length ? <p><b>Direct muscle attachments:</b> {landmark.muscleAttachments.join('; ')}</p> : null}
          {landmark.tendonAttachments?.length ? <p><b>Tendon attachments:</b> {landmark.tendonAttachments.join('; ')}</p> : null}
          {landmark.fascialAttachments?.length ? <p><b>Fascial attachments:</b> {landmark.fascialAttachments.join('; ')}</p> : null}
          {landmark.retinacularAttachments?.length ? <p><b>Retinacular attachments:</b> {landmark.retinacularAttachments.join('; ')}</p> : null}
          {landmark.duralAttachments?.length ? <p><b>Dural attachments:</b> {landmark.duralAttachments.join('; ')}</p> : null}
          {landmark.ligamentAttachments?.length ? <p><b>Ligament attachments:</b> {landmark.ligamentAttachments.join('; ')}</p> : null}
          {landmark.articulations?.length ? <p><b>Articulations:</b> {landmark.articulations.join('; ')}</p> : null}
          {landmark.clinicalSignificance && <p><b>Clinical significance:</b> {landmark.clinicalSignificance}</p>}
          {landmark.verificationStatus && <p><b>Verification:</b> <span className={"bone-status status-" + landmark.verificationStatus}>{landmark.verificationStatus.replaceAll("-", " ")}</span></p>}
          {landmark.verificationNote && <p><b>Verification note:</b> {landmark.verificationNote}</p>}
          <p><b>3D mapping:</b> {landmark.mappingStatus ?? "unmapped"}</p>
          <small>Sources: {landmark.sourceIds.map(id => {
            const source = BONE_DATABASE.sources.find(item => item.id === id);
            return source ? <a key={id} href={source.url} target="_blank" rel="noreferrer" title={source.scope}>{source.title}</a> : <span key={id}>{id}</span>;
          })}</small>
        </article>)}</div>
      : pretty(field.value).length > 0 ? <ul>{pretty(field.value).map((item, i) => <li key={i}>{item}</li>)}</ul> : <p className="bone-pending">{field.note || 'No curated entry yet.'}</p>}
    {field.note && field.value != null && <p className="bone-note">{field.note}</p>}
    {field.sourceIds?.length ? <p className="bone-source-ids">Sources: {field.sourceIds.join(', ')}</p> : null}
  </section>;
}
export default function BoneLibrary({ onClose, onExplore }: Props) {
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState('all');
  const [category, setCategory] = useState('all');
  const [region, setRegion] = useState('all');
  const [landmarkCategory, setLandmarkCategory] = useState('all');
  const [muscleFilter, setMuscleFilter] = useState('all');
  const [ligamentFilter, setLigamentFilter] = useState('all');
  const [articularFilter, setArticularFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(BONE_DATABASE.records[0]?.id ?? '');
  const categories = useMemo(() => [...new Set(BONE_DATABASE.records.map(b => b.category))].sort(), []);
  const regions = useMemo(() => [...new Set(BONE_DATABASE.records.map(b => b.region))].sort(), []);
  const allLandmarks = useMemo(() => BONE_DATABASE.records.flatMap(b => b.details.importantLandmarks.value ?? []), []);
  const landmarkCategories = useMemo(() => [...new Set(allLandmarks.map(l => l.category).filter(Boolean))].sort(), [allLandmarks]);
  const muscleNames = useMemo(() => [...new Set(allLandmarks.flatMap(l => l.muscleAttachments ?? []))].sort(), [allLandmarks]);
  const ligamentNames = useMemo(() => [...new Set(allLandmarks.flatMap(l => l.ligamentAttachments ?? []))].sort(), [allLandmarks]);
  const verificationStatuses = ['verified', 'variable', 'not-applicable', 'not-yet-researched', 'source-conflict'];
  const articulationNames = useMemo(() => [...new Set(allLandmarks.flatMap(l => l.articulations ?? []))].sort(), [allLandmarks]);
  const filtered = useMemo(() => BONE_DATABASE.records.filter(b =>
    (division === 'all' || b.division === division) &&
    (category === 'all' || b.category === category) &&
    (region === 'all' || b.region === region) &&
    (landmarkCategory === 'all' || (b.details.importantLandmarks.value ?? []).some(l => l.category === landmarkCategory)) &&
    (muscleFilter === 'all' || (b.details.importantLandmarks.value ?? []).some(l => (l.muscleAttachments ?? []).some(a => a === muscleFilter))) &&
    (ligamentFilter === 'all' || (b.details.importantLandmarks.value ?? []).some(l => (l.ligamentAttachments ?? []).some(a => a === ligamentFilter))) &&
    (articularFilter === 'all' || (b.details.importantLandmarks.value ?? []).some(l => (l.articulations ?? []).some(a => a.toLowerCase().includes(articularFilter.toLowerCase())))) &&
    (verificationFilter === 'all' || (b.details.importantLandmarks.value ?? []).some(l => l.verificationStatus === verificationFilter)) &&
    [b.englishName, b.hindiName, b.latinName, b.region,
      ...(b.details.importantLandmarks.value ?? []).flatMap(item => [item.name, item.latinName ?? '', item.description ?? '', item.exactLocation ?? '']),
      ...(b.details.attachments.muscleAttachments.value ?? []),
      ...(b.details.attachments.ligamentAttachments.value ?? []),
      ...(b.details.attachments.jointNames.value ?? []),
      ...(b.details.attachments.articulations.value ?? []),
    ].some(v => v.toLowerCase().includes(query.toLowerCase().trim()))
  ), [query, division, category, region, landmarkCategory, muscleFilter, ligamentFilter, articularFilter, verificationFilter]);
  const selected = filtered.find(b => b.id === selectedId) ?? filtered[0];
  const statusCounts = selected ? FIELD_LABELS.reduce((acc, [, get]) => { const status = get(selected).status; acc[status] = (acc[status] ?? 0) + 1; return acc; }, {} as Record<string, number>) : {};
  return <div className="bone-library-backdrop" role="dialog" aria-modal="true" aria-label="206 bone anatomy library">
    <div className="bone-library">
      <header className="bone-library-header"><div><div className="eyebrow">RUN TO WIN · ANATOMY REFERENCE</div><h2>206-Bone Library</h2><p>{BONE_DATABASE.convention}</p></div><button onClick={onClose} aria-label="Close bone library">✕</button></header>
      <div className="bone-library-summary"><strong>{BONE_DATABASE.records.length} records</strong><span>Axial: {BONE_DATABASE.records.filter(b=>b.division==='axial').length}</span><span>Appendicular: {BONE_DATABASE.records.filter(b=>b.division==='appendicular').length}</span><span>{BONE_DATABASE.sources.length} reference sources</span></div>
      <section className="bone-library-summary" aria-label="Stage 5 research completion dashboard">
        <strong>Stage 5 research audit</strong>
        <span>{STAGE_5_COMPLETION_REPORT.fullyVerifiedBones} / {STAGE_5_COMPLETION_REPORT.totalBones} fully verified</span>
        <span>{STAGE_5_COMPLETION_REPORT.fieldStatusTotals.verified} verified fields</span>
        <span>{STAGE_5_COMPLETION_REPORT.fieldStatusTotals["not-yet-researched"]} pending fields</span>
        <span>{STAGE_5_COMPLETION_REPORT.documentedLandmarkEntries} landmark entries</span>
        <span>{STAGE_5_COMPLETION_REPORT.mappedBones} bones mapped to verified 3D meshes</span>
        <span>{STAGE_5_COMPLETION_REPORT.candidateMappedBones} bones have unverified exact-name mesh candidates</span>
        <span>{STAGE_5_COMPLETION_REPORT.independentFieldSignoffCount} independent field sign-offs</span>
        <p>Landmark entries are text records; they are not yet mapped to 3D coordinates. Name-based 3D search is not an exact mesh match.</p>
      </section>
      <section className="bone-library-summary" aria-label="Stage 5.3 skull landmark inventory">
        <strong>Stage 5.3 · Skull landmark inventory</strong>
        <span>{STAGE_5_3_LANDMARK_RESEARCH_REPORT.inspectedBoneRecords} / {STAGE_5_3_LANDMARK_RESEARCH_REPORT.expectedBoneRecords} skull records present</span>
        <span>{STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries} current landmark entries</span>
        <span>{STAGE_5_3_LANDMARK_RESEARCH_REPORT.structuredLandmarkEntries} with structured metadata ({STAGE_5_3_LANDMARK_RESEARCH_REPORT.structuredMetadataCoveragePercent}%)</span>
        <span>{STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithValidRegisteredSources} with valid registered source IDs</span>
        <p>Inventory coverage is not proof of exhaustive landmark enumeration or independent expert verification. 3D landmark coordinates remain unmapped.</p>
      </section>
      <div className="bone-library-layout">
        <aside className="bone-library-list"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search bone, landmark, muscle, ligament, joint…" aria-label="Search bones"/><div className="bone-filters"><select value={division} onChange={e=>setDivision(e.target.value)}><option value="all">All divisions</option><option value="axial">Axial</option><option value="appendicular">Appendicular</option></select><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All groups</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={region} onChange={e=>setRegion(e.target.value)}><option value="all">All anatomical regions</option>{regions.map(r=><option key={r}>{r}</option>)}</select>
      <select value={landmarkCategory} onChange={e=>setLandmarkCategory(e.target.value)}><option value="all">All landmark types</option>{landmarkCategories.map(c=><option key={c} value={c}>{c?.replaceAll('-', ' ')}</option>)}</select>
      <select value={muscleFilter} onChange={e=>setMuscleFilter(e.target.value)}><option value="all">All muscle attachments</option>{muscleNames.map(c=><option key={c} value={c}>{c}</option>)}</select>
      <select value={ligamentFilter} onChange={e=>setLigamentFilter(e.target.value)}><option value="all">All ligament attachments</option>{ligamentNames.map(c=><option key={c} value={c}>{c}</option>)}</select>
      <select value={articularFilter} onChange={e=>setArticularFilter(e.target.value)}><option value="all">All articular relationships</option>{articulationNames.map(a=><option key={a} value={a}>{a}</option>)}</select>
      <select value={verificationFilter} onChange={e=>setVerificationFilter(e.target.value)}><option value="all">All verification statuses</option>{verificationStatuses.map(s=><option key={s} value={s}>{s.replaceAll('-', ' ')}</option>)}</select></div><p className="bone-result-count">{filtered.length} matching bones</p><div className="bone-results">{filtered.map(b=><button key={b.id} className={selected?.id===b.id?'selected':''} onClick={()=>setSelectedId(b.id)}><span>{b.englishName}</span><small>{b.region} · {b.side}</small></button>)}{!filtered.length&&<p className="bone-empty">No bones match this search.</p>}</div></aside>
        {selected ? <article className="bone-detail"><div className="bone-detail-title"><div><span className="bone-kicker">{selected.division} skeleton · {selected.category}</span><h3>{selected.englishName}</h3><p>{selected.hindiName} · <i>{selected.latinName}</i></p></div><span className="bone-side">{selected.side}</span></div><div className="bone-meta"><span>ID <b>{selected.id}</b></span><span>Type <b>{selected.boneType}</b></span><span>Region <b>{selected.region}</b></span></div><button className="bone-explore-button" onClick={()=>onExplore(selected.englishName)}>Search this bone by name in the 3D atlas ↗</button><div className="bone-status-summary">{Object.entries(statusCounts).map(([s,n])=><span key={s} className={'bone-status status-'+s}>{n} {s.replaceAll('-', ' ')}</span>)}</div><div className="bone-fields">{FIELD_LABELS.map(([label,get])=><Field key={label} label={label} field={get(selected)}/>)}</div><h4 className="bone-sources-title">Database references</h4><div className="bone-sources">{selected.sourceIds.map(id=>{const source=BONE_DATABASE.sources.find(s=>s.id===id);return source?<a key={id} href={source.url} target="_blank" rel="noreferrer"><b>{source.title}</b><small>{source.publisher} · {source.scope}</small></a>:null;})}</div><p className="bone-mapping-note">3D mesh mapping status: <b>{selected.modelMapping.status}</b>. {selected.modelMapping.note}{selected.modelMapping.meshIds.length ? <span> Candidate mesh: {selected.modelMapping.meshIds.join(", ")} · FMA: {selected.modelMapping.fmaConceptIds.join(", ")} · source name: {(selected.modelMapping.sourcePartNames ?? []).join(", ")}</span> : null}</p></article> : <div className="bone-empty">Select a bone to inspect its anatomy.</div>}
      </div>
    </div>
  </div>;
}
