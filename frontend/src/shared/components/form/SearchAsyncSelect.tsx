import { useState } from 'react';
import Select, { FormatOptionLabelMeta, SingleValue } from 'react-select';
import { IOptions } from '@shared/interfaces';
import { IoSearch } from 'react-icons/io5';

interface IProps<T> {
	hook: (
		st: string,
		page?: number,
		size?: number
	) => { data?: { data: T[] }; isLoading: boolean };
	handleChange: (data: T) => void;
	getOptionValue: (item: T) => string;
	getOptionLabel: (item: T) => string;
	formatOptionLabel?:
		| ((
				data: IOptions<T>,
				formatOptionLabelMeta: FormatOptionLabelMeta<IOptions<T>>
		  ) => React.ReactNode)
		| undefined;

	/** Optional preselected option in Select shape: { value, label, data? } */
	defaultOption?: { value: string; label: string; data?: T } | null;
}

const promiseOptions = <T,>(
	data: T[] | undefined,
	getOptionValue: (item: T) => string,
	getOptionLabel: (item: T) => string
) => {
	return (
		data?.map(el => ({
			value: getOptionValue(el),
			label: getOptionLabel(el),
			data: el as T,
		})) ?? []
	);
};

const normalize = (value: string) =>
	value
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase();

const searchTextCache = new WeakMap<object, string>();

const collectText = (value: unknown, acc: string[]) => {
	if (value === null || value === undefined) return;

	if (typeof value === 'string' || typeof value === 'number') {
		acc.push(String(value));
		return;
	}

	if (Array.isArray(value)) {
		value.forEach(item => collectText(item, acc));
		return;
	}

	if (typeof value === 'object') {
		Object.values(value as Record<string, unknown>).forEach(item =>
			collectText(item, acc)
		);
	}
};

/** Texto plano del registro para poder buscar por cualquier campo (código, nombre, etc.). */
const getItemSearchText = <T,>(item: T): string => {
	if (!item || typeof item !== 'object') return '';

	const cached = searchTextCache.get(item as object);
	if (cached !== undefined) return cached;

	const acc: string[] = [];
	collectText(item, acc);
	const text = normalize(acc.join(' '));
	searchTextCache.set(item as object, text);
	return text;
};

export const SearchAsyncSelect = <T,>({
	hook,
	handleChange,
	getOptionLabel,
	getOptionValue,
	formatOptionLabel,
	defaultOption = null,
}: IProps<T>) => {
	// Se precargan todas las opciones una sola vez y el filtrado es local,
	// así el listado aparece completo al abrir y la búsqueda responde al instante.
	const { data, isLoading } = hook('');

	const fetchedOptions = promiseOptions(
		data?.data,
		getOptionValue,
		getOptionLabel
	);

	const defaultSelectOption = defaultOption
		? { ...defaultOption, data: defaultOption.data as T }
		: null;

	const options = defaultSelectOption
		? [
				defaultSelectOption,
				...fetchedOptions.filter(
					o => o.value !== defaultSelectOption.value
				),
			]
		: fetchedOptions;

	const [selected, setSelected] = useState<{
		value: string;
		label: string;
		data: T;
	} | null>(defaultSelectOption);

	const handleSelect = (
		e: SingleValue<{
			value: string;
			label: string;
			data: T;
		}>
	) => {
		if (!e) return;
		handleChange(e.data);
		setSelected(e);
	};

	const filterOption = (
		option: { label: string; data: unknown },
		inputValue: string
	) => {
		const needle = normalize(inputValue.trim());
		if (!needle) return true;

		const haystack = `${normalize(option.label)} ${getItemSearchText(
			option.data as T
		)}`;
		return haystack.includes(needle);
	};

	return (
		<Select
			styles={{
				control: baseStyles => ({
					...baseStyles,
					cursor: 'text',
					outline: 'none',
					boxShadow: 'none',
				}),
			}}
			components={{
				DropdownIndicator: () => (
					<IoSearch className="size-5 mx-2 text-gray-400 shrink-0" />
				),
				IndicatorSeparator: () => null,
			}}
			isLoading={isLoading}
			options={options}
			value={selected}
			formatOptionLabel={formatOptionLabel}
			onChange={handleSelect}
			loadingMessage={() => 'Cargando...'}
			noOptionsMessage={() => 'No se obtuvieron resultados.'}
			placeholder="Buscar..."
			filterOption={filterOption}
		/>
	);
};
