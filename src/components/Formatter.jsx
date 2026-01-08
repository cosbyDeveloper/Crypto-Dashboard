// Enhanced price formatter for low-value crypto
export const formatPrice = (price) => {
	if (!price && price !== 0) return '$0.00';

	// Handle very small prices with appropriate decimal places
	if (price < 0.00000001) {
		// Less than 0.00000001
		return `$${price.toFixed(12)}`;
	} else if (price < 0.000001) {
		// Less than 0.000001
		return `$${price.toFixed(10)}`;
	} else if (price < 0.001) {
		// Less than 0.001
		return `$${price.toFixed(8)}`;
	} else if (price < 1) {
		// Less than 1
		return `$${price.toFixed(6)}`;
	} else if (price < 1000) {
		// Less than 1000
		return `$${price.toFixed(2)}`;
	} else {
		// 1000 and above
		return `$${price.toLocaleString('en-US', {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		})}`;
	}
};

// Format BTC price specifically
export const formatBTCPrice = (price) => {
	if (!price && price !== 0) return '0.00000000';

	if (price < 0.00000001) {
		return price.toFixed(12);
	} else if (price < 0.000001) {
		return price.toFixed(10);
	} else if (price < 0.001) {
		return price.toFixed(8);
	} else if (price < 1) {
		return price.toFixed(6);
	} else {
		return price.toFixed(4);
	}
};

// Format large numbers (market cap, volume)
export const formatLargeNumber = (num) => {
	if (!num && num !== 0) return '$0';

	if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
	if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
	if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
	if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
	return formatPrice(num);
};

// Format supply numbers
export const formatSupply = (num) => {
	if (!num && num !== 0) return '0';

	if (num >= 1e12) return `${(num / 1e12).toFixed(2)}T`;
	if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
	if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
	if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
	return num.toLocaleString('en-US');
};

// Format percentage
export const formatPercent = (num) => {
	if (!num && num !== 0) return '0.00%';
	return `${num > 0 ? '+' : ''}${num?.toFixed(2)}%`;
};
