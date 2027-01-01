import { tr } from './i18n';
import type { BundleSortPreference } from './bundleSorting';
import './BundleSort.css';

export default function BundleSort({ value, onChange, byChoiceMonth = false }: { value: BundleSortPreference; onChange: (value: BundleSortPreference) => void; byChoiceMonth?: boolean }) {
  return <label className="bundle-sort"><span>{tr('Сортировка')}</span><select aria-label={tr('Сортировка')} value={value} onChange={event => onChange(event.target.value as BundleSortPreference)}>
    <option value="dateDesc">{tr(byChoiceMonth ? 'Месяц выпуска: сначала новые' : 'Дата покупки: сначала новые')}</option>
    <option value="dateAsc">{tr(byChoiceMonth ? 'Месяц выпуска: сначала старые' : 'Дата покупки: сначала старые')}</option>
    <option value="titleAsc">{tr('Название: А–Я')}</option>
    <option value="titleDesc">{tr('Название: Я–А')}</option>
  </select></label>;
}
