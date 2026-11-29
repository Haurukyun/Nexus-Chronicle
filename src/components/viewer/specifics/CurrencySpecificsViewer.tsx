import React from 'react';
import { Currency, WorldEntity } from '../../../types';
import { FieldRow, LinksDisplay } from '../../ui';
import { ViewerSectionCard } from '../ViewerSectionCard';
import { BulletListDisplay } from '../BulletListDisplay';
import { useWorldStore } from '../../../store/useWorldStore';
import { hasAnyContent, isFieldVisible, shouldHideEmptyFields } from '../../../utils/fieldVisibilityUtils';

interface Props {
    entity: Currency;
    allEntities: WorldEntity[];
    onNavigate: (id: string) => void;
    backlinks?: any;
}

export const CurrencySpecificsViewer: React.FC<Props> = ({ entity, allEntities, onNavigate }) => {
    const world = useWorldStore(state => state.world);
    const hideEmpty = shouldHideEmptyFields(world, entity);
    const show = (key: string) => isFieldVisible(world, 'currency', key);

    const hasEconomy = hasAnyContent(entity.priceCurrencies, entity.madeFromResources, entity.pairedItems);
    const hasTraits = show('traits') && hasAnyContent(entity.traits);
    const hasLinks = hasAnyContent(entity.pairedLocations, entity.usedByRaces, entity.pairedConnectedNotes);
    const hasGovernance = hasAnyContent(entity.usedInPoliticalGroups, entity.usedInOtherGroups);

    return (
        <div className="space-y-6">
            {(!hideEmpty || hasEconomy) && hasEconomy && (
                <ViewerSectionCard id="section-economy" title="Value, Materials & Exchange">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        <FieldRow label="Exchange Rates" value={entity.priceCurrencies} />
                        <FieldRow label="Made From Resources" value={entity.madeFromResources} />
                    </div>
                    {hasAnyContent(entity.pairedItems) && (
                        <div className="mt-4 border-t border-current/10 pt-4">
                            <LinksDisplay label="Connected Items" ids={entity.pairedItems || []} all={allEntities} onNav={onNavigate} />
                        </div>
                    )}
                </ViewerSectionCard>
            )}

            {hasTraits && (
                <ViewerSectionCard id="section-traits" title="Minting & Defining Features">
                    <BulletListDisplay raw={entity.traits} />
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasLinks) && hasLinks && (
                <ViewerSectionCard id="section-links" title="Circulation & Connections">
                    <div className="space-y-3">
                        <LinksDisplay label="Used in Locations" ids={entity.pairedLocations || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Used by Species" ids={entity.usedByRaces || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Connected Lore Notes" ids={entity.pairedConnectedNotes || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}

            {(!hideEmpty || hasGovernance) && hasGovernance && (
                <ViewerSectionCard id="section-governance" title="Issuing & Governing Groups">
                    <div className="space-y-3">
                        <LinksDisplay label="Used by Political Groups" ids={entity.usedInPoliticalGroups || []} all={allEntities} onNav={onNavigate} />
                        <LinksDisplay label="Used by Organizations" ids={entity.usedInOtherGroups || []} all={allEntities} onNav={onNavigate} />
                    </div>
                </ViewerSectionCard>
            )}
        </div>
    );
};
