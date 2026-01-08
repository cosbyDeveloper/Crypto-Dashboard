const FilterInput = ({ filter, onFilterInput }) => {
	return (
		<div className='filter'>
			<input
				type='text'
				value={filter}
				placeholder='Filter coins by name or symbol'
				onChange={(e) => onFilterInput(e.target.value)}
			/>
		</div>
	);
};

export default FilterInput;
