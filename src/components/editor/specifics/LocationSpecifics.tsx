import React from 'react';
import { Location, WorldEntity, EntityType } from '../../../types';
import { EditorGroup } from '../EditorGroup';
import { GroupRoleGroup } from '../GroupRoleGroup';
import { FormInput, SmartSelect, MarkdownEditor } from '../../ui';
import { TraitListEditor } from '../TraitListEditor';
import { Info, MapPin, Calendar, Hourglass, Sparkles, Anchor, Users, Maximize, MessageSquare, Coins, Home, Pickaxe, Gem, Tent, UserCircle, User, Leaf, Globe, Compass, Crosshair, Trash2, Navigation, Shield, AlertTriangle, Landmark, CloudRain } from 'lucide-react';
import { useWorldStore } from '../../../store/useWorldStore';
import { mergeSuggestions } from '../../../utils/suggestionUtils';
import { isFieldVisible } from '../../../utils/fieldVisibilityUtils';
import { useTheme } from '../../../theme';

interface Props {
    entity: Location;
    allEntities: WorldEntity[];
    onUpdate: (data: Location) => void;
    onCreateNew: (type: EntityType, search: string, open: boolean) => string | void;
}

export const LocationSpecifics: React.FC<Props> = ({ entity: loc, allEntities, onUpdate, onCreateNew }) => {
    const world = useWorldStore(state => state.world);
    const mapImage = world.mapImage;
    const customSuggestions = world.customSuggestions || {};
    const showField = (key: string) => isFieldVisible(world, 'location', key);
    const { layoutMode, themeId } = useTheme();
    const isWikiMode = layoutMode === 'wiki';
    const isRoyal = themeId === 'royal-codex';

    const inputClass = isRoyal
        ? `w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-[#70121e] text-[#2b1810] font-serif`
        : isWikiMode
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-yellow-500'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-1 focus:ring-yellow-500';

    const textareaClass = isRoyal
        ? 'w-full bg-[#fbf8ef] border border-[#c8a96e]/60 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-inner text-[#2b1810] font-serif focus:ring-1 focus:ring-[#70121e]'
        : isWikiMode
            ? 'w-full bg-white border border-[#d4c8af] rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm'
            : 'w-full bg-slate-800/40 border border-slate-700 rounded-xl px-4 py-3 outline-none resize-none text-sm shadow-sm';

    const labelClass = `text-[10px] font-black uppercase tracking-widest pl-1 mb-1 block ${isRoyal ? 'text-[#451a03] font-serif font-bold' : isWikiMode ? 'text-[#854d0e]' : 'text-slate-500'
        }`;

    return (
        <>
            {/* Atlas Anchor & Coordinate Picker (P2 #10) */}
            <EditorGroup title="Atlas Anchor & Map Coordinates" icon={Compass}>
                <div className={`col-span-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-2xl border ${isRoyal ? 'bg-[#fbf8ef] border-[#c8a96e]/30' : 'bg-black/10 border-white/5'}`}>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider">Atlas Pin Status:</span>
                            {loc.coordinates ? (
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 ${isRoyal ? 'bg-[#70121e]/10 text-[#70121e]' : isWikiMode ? 'bg-[#b91c1c]/10 text-[#b91c1c]' : 'bg-[#fef08a]/20 text-[#fef08a]'
                                    }`}>
                                    <MapPin size={11} /> Anchored (X: {loc.coordinates.x}%, Y: {loc.coordinates.y}%)
                                </span>
                            ) : (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-500/20 text-slate-400">
                                    Unanchored (Abstract / Uncharted)
                                </span>
                            )}
                        </div>
                        <p className="text-[10px] opacity-50 mt-1">
                            Coordinates anchor this location to the Atlas and enable automated League / Journey calculations in The Grand Voyager.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        {loc.coordinates ? (
                            <button
                                type="button"
                                onClick={() => onUpdate({ ...loc, coordinates: undefined })}
                                className="px-3 py-1.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                                title="Remove map coordinates"
                            >
                                <Trash2 size={12} /> Clear Pin
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => onUpdate({ ...loc, coordinates: { x: 50, y: 50 } })}
                                className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${isRoyal
                                    ? 'border-[#c8a96e]/40 text-[#70121e] hover:bg-[#c8a96e]/10'
                                    : isWikiMode
                                        ? 'border-[#b91c1c]/40 text-[#b91c1c] hover:bg-[#b91c1c]/10'
                                        : 'border-yellow-500/40 text-yellow-300 hover:bg-yellow-500/10'
                                    }`}
                            >
                                <Crosshair size={12} /> Pin at Center (50%, 50%)
                            </button>
                        )}
                    </div>
                </div>

                {/* Coordinate Number Inputs */}
                <div className="col-span-6">
                    <label className={labelClass}>
                        Coordinate X (% across map, 0 - 100)
                    </label>
                    <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        placeholder="e.g. 45.2"
                        value={loc.coordinates?.x ?? ""}
                        onChange={(e) => {
                            const val = e.target.value === "" ? null : parseFloat(e.target.value);
                            if (val === null) {
                                if (!loc.coordinates?.y) onUpdate({ ...loc, coordinates: undefined });
                                else onUpdate({ ...loc, coordinates: { x: 0, y: loc.coordinates.y } });
                            } else {
                                onUpdate({ ...loc, coordinates: { x: Math.max(0, Math.min(100, val)), y: loc.coordinates?.y ?? 50 } });
                            }
                        }}
                        className={inputClass}
                    />
                </div>

                <div className="col-span-6">
                    <label className={labelClass}>
                        Coordinate Y (% down map, 0 - 100)
                    </label>
                    <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        placeholder="e.g. 62.8"
                        value={loc.coordinates?.y ?? ""}
                        onChange={(e) => {
                            const val = e.target.value === "" ? null : parseFloat(e.target.value);
                            if (val === null) {
                                if (!loc.coordinates?.x) onUpdate({ ...loc, coordinates: undefined });
                                else onUpdate({ ...loc, coordinates: { x: loc.coordinates.x, y: 0 } });
                            } else {
                                onUpdate({ ...loc, coordinates: { x: loc.coordinates?.x ?? 50, y: Math.max(0, Math.min(100, val)) } });
                            }
                        }}
                        className={inputClass}
                    />
                </div>

                {/* Interactive Mini-Map Canvas */}
                <div className="col-span-12 space-y-2">
                    <div className="flex items-center justify-between pl-1">
                        <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${isRoyal ? 'text-[#451a03]' : isWikiMode ? 'text-[#854d0e]' : 'text-slate-500'}`}>
                            <Navigation size={12} className="opacity-60" /> Interactive Atlas Pin Picker
                        </span>
                        <span className="text-[9px] opacity-40 italic">
                            Click anywhere on the map below to place or move the pin
                        </span>
                    </div>

                    <div
                        onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
                            const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
                            onUpdate({ ...loc, coordinates: { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) } });
                        }}
                        className={`relative w-full aspect-[21/9] rounded-2xl overflow-hidden border-2 cursor-crosshair shadow-lg group select-none ${isRoyal ? 'border-[#c8a96e] bg-[#ede2cc]' : isWikiMode ? 'border-[#d4c8af] bg-[#eadecc]' : 'border-slate-700 bg-slate-950'
                            }`}
                    >
                        {/* Map Image */}
                        <img
                            src={mapImage}
                            alt="World Map"
                            className="w-full h-full object-cover pointer-events-none filter contrast-105"
                        />

                        {/* Subtle Grid Overlay */}
                        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

                        {/* Pin marker */}
                        {loc.coordinates && (
                            <div
                                style={{
                                    left: `${loc.coordinates.x}%`,
                                    top: `${loc.coordinates.y}%`
                                }}
                                className="absolute -translate-x-1/2 -translate-y-full pointer-events-none flex flex-col items-center animate-in zoom-in duration-200"
                            >
                                <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider mb-0.5 shadow-md whitespace-nowrap ${isRoyal ? 'bg-[#70121e] text-[#fff8e7]' : isWikiMode ? 'bg-[#b91c1c] text-white' : 'bg-black/90 text-yellow-300 border border-yellow-500/40'
                                    }`}>
                                    {loc.name || 'Location'}
                                </div>
                                <div className={`relative flex items-center justify-center p-1.5 rounded-full shadow-2xl ${isRoyal ? 'bg-[#70121e] text-[#fff8e7]' : isWikiMode ? 'bg-[#b91c1c] text-white' : 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.8)]'
                                    }`}>
                                    <MapPin size={18} fill="currentColor" />
                                </div>
                                <div className={`w-1.5 h-1.5 rounded-full shadow-md -mt-0.5 ${isRoyal ? 'bg-[#70121e]' : 'bg-yellow-400'}`} />
                            </div>
                        )}

                        {/* Hover hint */}
                        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-[9px] font-mono text-white/70 pointer-events-none">
                            {loc.coordinates ? `Pin: ${loc.coordinates.x}%, ${loc.coordinates.y}%` : 'Click map to place pin'}
                        </div>
                    </div>
                </div>
            </EditorGroup>

            <EditorGroup title="Basic information" icon={Info}>
                <SmartSelect label="Succeeding Locations" icon={MapPin} ids={loc.succedingLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...loc, succedingLocations: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Preceding Locations" icon={MapPin} ids={loc.preceedingLocations || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...loc, preceedingLocations: ids })} onCreate={onCreateNew} gridSpan={6} />

                <FormInput label="Date of creation" icon={Calendar} value={loc.creationTime || ""} onChange={(v: string) => onUpdate({ ...loc, creationTime: v })} gridSpan={6} />
                <FormInput label="Date of end" icon={Hourglass} value={loc.endTIme || ""} onChange={(v: string) => onUpdate({ ...loc, endTIme: v })} gridSpan={6} />

                <div className="col-span-12">
                    <TraitListEditor
                        label="Unusual features / Traits"
                        value={loc.features || ""}
                        onChange={(v) => onUpdate({ ...loc, features: v })}
                        suggestions={mergeSuggestions(['Floating Spires', 'Perpetual Twilight', 'Subterranean Vaults', 'Mana-Rich Soil', 'Shifting Corridors', 'Ancient Runes'], customSuggestions['location'])}
                        placeholder="Add an unusual feature..."
                        suggestionCategory="location"
                    />
                </div>

                <FormInput label="Location type" icon={Anchor} value={loc.locationType || ""} options={['Settlement', 'Academy / School', 'Dungeon', 'Empire', 'Citadel / Fortress', 'District / Wing', 'Wilderness', 'Holy Ground', 'Ruins', 'Planar Overlay']} onChange={(v: string) => onUpdate({ ...loc, locationType: v })} gridSpan={4} />
                <FormInput label="Population" icon={Users} value={loc.population || ""} onChange={(v: string) => onUpdate({ ...loc, population: v })} gridSpan={4} />
                <FormInput label="Size" icon={Maximize} value={loc.size || ""} onChange={(v: string) => onUpdate({ ...loc, size: v })} gridSpan={4} />
                {showField('threatLevel') && (
                    <>
                        <FormInput label="Threat Level" icon={AlertTriangle} value={loc.threatLevel || ""} options={['Safe', 'Guarded', 'Hazardous', 'Deadly', 'Forbidden']} onChange={(v: string) => onUpdate({ ...loc, threatLevel: v })} gridSpan={6} />
                        <FormInput label="Travel & Access" icon={Navigation} value={loc.travelAndAccess || ""} placeholder="Travel time, portals, entry permits, barriers..." onChange={(v: string) => onUpdate({ ...loc, travelAndAccess: v })} gridSpan={6} />
                    </>
                )}

                <SmartSelect label="Local Languages" icon={MessageSquare} ids={loc.localLanguageIds || []} type="language" all={allEntities} onChange={(ids) => onUpdate({ ...loc, localLanguageIds: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Local Currencies" icon={Coins} ids={loc.localCurrencyIds || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...loc, localCurrencyIds: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Local Cultures" icon={Home} ids={loc.localCultureIds || []} type="culture" all={allEntities} onChange={(ids) => onUpdate({ ...loc, localCultureIds: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Common Occupations" icon={Pickaxe} ids={loc.commonOccupationIds || []} type="occupation" all={allEntities} onChange={(ids) => onUpdate({ ...loc, commonOccupationIds: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Local Resources" icon={Gem} ids={loc.localResourceIds || []} type="resource" all={allEntities} onChange={(ids) => onUpdate({ ...loc, localResourceIds: ids })} onCreate={onCreateNew} gridSpan={12} />

                <SmartSelect label="Neighbouring Locations" icon={MapPin} ids={loc.neighbouringLocationIds || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...loc, neighbouringLocationIds: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Other connected Locations" icon={MapPin} ids={loc.otherConnectedLocationIds || []} type="location" all={allEntities} onChange={(ids) => onUpdate({ ...loc, otherConnectedLocationIds: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>

            <EditorGroup title="Traditions & Customs" icon={Tent}>
                <div className="col-span-12 space-y-2">
                    <MarkdownEditor
                        value={loc.traditionsAndCustoms || ""}
                        onChange={(v) => onUpdate({ ...loc, traditionsAndCustoms: v })}
                        allEntities={allEntities}
                        minHeight="h-48"
                        placeholder="Local customs, rituals, school anthems, and [[Entity]] links..."
                    />
                </div>
            </EditorGroup>

            {(showField('atmosphereNotes') || showField('governanceAndLaws') || showField('economyAndTrade') || showField('subLocations')) && (
            <EditorGroup title="Atmosphere, Governance & Sub-Locations" icon={Landmark}>
                {showField('atmosphereNotes') && (
                <TraitListEditor
                    label="Sensory Atmosphere"
                    value={loc.atmosphereNotes || ''}
                    onChange={(v) => onUpdate({ ...loc, atmosphereNotes: v })}
                    suggestions={mergeSuggestions(['Smell of sulfur & parchment', 'Echoing bells', 'Lantern-lit fog', 'Bustling market chatter', 'Oppressive silence', 'Crackling mana static'], customSuggestions['location'])}
                    placeholder="Add sight, sound, smell, or mood..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('governanceAndLaws') && (
                <TraitListEditor
                    label="Governance & Local Laws"
                    value={loc.governanceAndLaws || ''}
                    onChange={(v) => onUpdate({ ...loc, governanceAndLaws: v })}
                    suggestions={mergeSuggestions(['Strict curfew', 'Weapons peace-bonded', 'Rank-based authority', 'Guild charter law', 'Mandatory uniform', 'No unauthorized magic'], customSuggestions['location'])}
                    placeholder="Add law, custom, or school rule..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('economyAndTrade') && (
                <TraitListEditor
                    label="Economy, Trade & Funding"
                    value={loc.economyAndTrade || ''}
                    onChange={(v) => onUpdate({ ...loc, economyAndTrade: v })}
                    suggestions={mergeSuggestions(['Mana crystal mining', 'Royal patronage', 'Tuition & stipends', 'Maritime trade', 'Alchemy exports', 'Black market'], customSuggestions['location'])}
                    placeholder="Add export, industry, or funding source..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('subLocations') && (
                <TraitListEditor
                    label="Districts, Wings & Sub-Locations"
                    value={loc.subLocations || ''}
                    onChange={(v) => onUpdate({ ...loc, subLocations: v })}
                    suggestions={mergeSuggestions(['Grand Courtyard', 'Library Archive', 'Training Grounds', 'Underground Vault', 'Dormitory Wing', 'Market Square'], customSuggestions['location'])}
                    placeholder="Add district, wing, floor, or room..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
            </EditorGroup>
            )}

            {(showField('defenses') || showField('hazards') || showField('notableLandmarks') || showField('climateNotes')) && (
            <EditorGroup title="Defenses, Hazards & Landmarks" icon={Shield}>
                {showField('defenses') && (
                <TraitListEditor
                    label="Defenses & Fortifications"
                    value={loc.defenses || ''}
                    onChange={(v) => onUpdate({ ...loc, defenses: v })}
                    suggestions={mergeSuggestions(['Stone Walls', 'City Gates', 'Watchtowers', 'Moat', 'Drawbridge', 'Garrison', 'Magical Wards', 'Palisade', 'Portcullis', 'Arrow Slits'], customSuggestions['location'])}
                    placeholder="Add a defense structure..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('hazards') && (
                <TraitListEditor
                    label="Hazards & Dangers"
                    value={loc.hazards || ''}
                    onChange={(v) => onUpdate({ ...loc, hazards: v })}
                    suggestions={mergeSuggestions(['Cursed Ground', 'Miasma', 'Flood Prone', 'Earthquake Zone', 'Toxic Plants', 'Monster Den', 'Quicksand', 'Lava Fields', 'Haunted Area', 'Blizzard Season'], customSuggestions['location'])}
                    placeholder="Add a hazard or danger..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('notableLandmarks') && (
                <TraitListEditor
                    label="Notable Landmarks"
                    value={loc.notableLandmarks || ''}
                    onChange={(v) => onUpdate({ ...loc, notableLandmarks: v })}
                    suggestions={mergeSuggestions(['Ancient Ruins', 'Sacred Temple', 'Grand Marketplace', 'Royal Palace', 'Giant Statue', 'Mystic Fountain', 'Old Library', 'Lighthouse', 'Arena', 'Memorial'], customSuggestions['location'])}
                    placeholder="Add a landmark or point of interest..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
                {showField('climateNotes') && (
                <TraitListEditor
                    label="Climate & Weather Notes"
                    value={loc.climateNotes || ''}
                    onChange={(v) => onUpdate({ ...loc, climateNotes: v })}
                    suggestions={mergeSuggestions(['Perpetual Mist', 'Harsh Winters', 'Scorching Summers', 'Monsoon Season', 'Constant Drizzle', 'Magical Storms', 'Drought-Prone', 'Tropical', 'Arctic', 'Mild Year-Round'], customSuggestions['location'])}
                    placeholder="Add a climate or weather note..."
                    gridSpan={6}
                    suggestionCategory="location"
                />
                )}
            </EditorGroup>
            )}

            <EditorGroup title="Resident information" icon={UserCircle}>
                <SmartSelect label="Originated from" icon={User} ids={loc.pairedOriginCharactersNew || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...loc, pairedOriginCharactersNew: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Currently living" icon={User} ids={loc.pairedCurrentCharactersNew || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...loc, pairedCurrentCharactersNew: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Deceased here" icon={User} ids={loc.pairedDemiseCharactersNew || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...loc, pairedDemiseCharactersNew: ids })} onCreate={onCreateNew} gridSpan={4} />
                <SmartSelect label="Other connections" icon={User} ids={loc.pairedConnectedCharacter || []} type="character" all={allEntities} onChange={(ids) => onUpdate({ ...loc, pairedConnectedCharacter: ids })} onCreate={onCreateNew} gridSpan={6} />
                <SmartSelect label="Local Species/Flora/Fauna" icon={Leaf} ids={loc.pairedConnectedRaces || []} type="species" all={allEntities} onChange={(ids) => onUpdate({ ...loc, pairedConnectedRaces: ids })} onCreate={onCreateNew} gridSpan={6} />
            </EditorGroup>

            <EditorGroup title="Governance Connections" icon={Anchor}>
                <div className={`col-span-12 border-b pb-4 mb-2 ${isRoyal ? 'border-[#c8a96e]/30' : 'border-slate-500/10'}`}>
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${isRoyal ? 'text-[#451a03] font-serif' : 'text-slate-500'}`}>Governing Authorities</h3>
                    <p className="text-[9px] opacity-40 italic">Groups that wield primary power over this territory</p>
                </div>
                <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    <GroupRoleGroup label="Governing Ideologies/Political groups" roleKey="political" entity={{ ...loc, groupConnections: loc.governingGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, governingGroupConnections: { ...loc.governingGroupConnections, political: d.groupConnections.political } })} onCreateNew={onCreateNew} isCustomGoverning />
                    <GroupRoleGroup label="Governing Organizations/Other groups" roleKey="organization" entity={{ ...loc, groupConnections: loc.governingGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, governingGroupConnections: { ...loc.governingGroupConnections, organization: d.groupConnections.organization } })} onCreateNew={onCreateNew} isCustomGoverning />
                    <GroupRoleGroup label="Governing Teachings/Religious groups" roleKey="religious" entity={{ ...loc, groupConnections: loc.governingGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, governingGroupConnections: { ...loc.governingGroupConnections, religious: d.groupConnections.religious } })} onCreateNew={onCreateNew} isCustomGoverning />
                    <GroupRoleGroup label="Governing Schools of Magic/Magical groups" roleKey="magic" entity={{ ...loc, groupConnections: loc.governingGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, governingGroupConnections: { ...loc.governingGroupConnections, magic: d.groupConnections.magic } })} onCreateNew={onCreateNew} isCustomGoverning />
                    <GroupRoleGroup label="Governing Sciences/Technological groups" roleKey="science" entity={{ ...loc, groupConnections: loc.governingGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, governingGroupConnections: { ...loc.governingGroupConnections, science: d.groupConnections.science } })} onCreateNew={onCreateNew} isCustomGoverning />
                </div>
            </EditorGroup>

            <EditorGroup title="Influential Connections" icon={Globe}>
                <div className={`col-span-12 border-b pb-4 mb-2 ${isRoyal ? 'border-[#c8a96e]/30' : 'border-slate-500/10'}`}>
                    <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${isRoyal ? 'text-[#451a03] font-serif' : 'text-slate-500'}`}>Connected Entities</h3>
                    <p className="text-[9px] opacity-40 italic">Groups with significant influence but no formal authority</p>
                </div>
                <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    <GroupRoleGroup label="Connected Ideologies/Political groups" roleKey="political" entity={{ ...loc, groupConnections: loc.connectedGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, connectedGroupConnections: { ...loc.connectedGroupConnections, political: d.groupConnections.political } })} onCreateNew={onCreateNew} />
                    <GroupRoleGroup label="Connected Organizations/Other groups" roleKey="organization" entity={{ ...loc, groupConnections: loc.connectedGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, connectedGroupConnections: { ...loc.connectedGroupConnections, organization: d.groupConnections.organization } })} onCreateNew={onCreateNew} />
                    <GroupRoleGroup label="Connected Teachings/Religious groups" roleKey="religious" entity={{ ...loc, groupConnections: loc.connectedGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, connectedGroupConnections: { ...loc.connectedGroupConnections, religious: d.groupConnections.religious } })} onCreateNew={onCreateNew} />
                    <GroupRoleGroup label="Connected Schools of Magic/Magical groups" roleKey="magic" entity={{ ...loc, groupConnections: loc.connectedGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, connectedGroupConnections: { ...loc.connectedGroupConnections, magic: d.groupConnections.magic } })} onCreateNew={onCreateNew} />
                    <GroupRoleGroup label="Connected Sciences/Technological groups" roleKey="science" entity={{ ...loc, groupConnections: loc.connectedGroupConnections || {} } as any} allEntities={allEntities} onUpdate={(d: any) => onUpdate({ ...loc, connectedGroupConnections: { ...loc.connectedGroupConnections, science: d.groupConnections.science } })} onCreateNew={onCreateNew} />
                </div>
            </EditorGroup>
        </>
    );
};
