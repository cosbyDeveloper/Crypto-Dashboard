import { Link } from 'react-router';
import { formatPrice, formatLargeNumber } from './Formatter';

const CoinCard = ({ coin, index }) => {
	return (
		<Link to={`/coins/${coin.id}`} style={{ textDecoration: 'none' }}>
			<div className='coin-card'>
				<div className='coin-header'>
					<img src={coin.image} alt={coin.name} className='coin-image' />
					<div>
						<h2>{coin.name}</h2>
						<p className='symbol'>{coin.symbol?.toUpperCase()}</p>
					</div>
				</div>

				{/* Price Section */}
				<div className='price-section'>
					<p className='price'>{formatPrice(coin.current_price)}</p>
					<p
						className={`price-change ${
							coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'
						}`}>
						{coin.price_change_percentage_24h >= 0 ? '▲' : '▼'}
						{Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
					</p>
				</div>

				{/* Key Stats */}
				<div className='card-stats'>
					<div className='stat-row'>
						<span className='stat-label'>Market Cap:</span>
						<span className='stat-value'>
							{formatLargeNumber(coin.market_cap)}
						</span>
					</div>
					<div className='stat-row'>
						<span className='stat-label'>24h Volume:</span>
						<span className='stat-value'>
							{formatLargeNumber(coin.total_volume)}
						</span>
					</div>
					<div className='stat-row'>
						<span className='stat-label'>Rank:</span>
						<span className='stat-value'>#{index + 1}</span>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default CoinCard;
