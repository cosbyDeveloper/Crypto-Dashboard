import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import {
	formatPrice,
	formatBTCPrice,
	formatLargeNumber,
	formatSupply,
	formatPercent,
} from '../components/Formatter';
import Spinner from '../components/Spinner';
import CoinChart from '../components/CoinChart';

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailsPage = () => {
	const [coin, setCoin] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const { id } = useParams();

	useEffect(() => {
		const fetchCoin = async () => {
			try {
				const res = await fetch(`${API_URL}/${id}`);
				if (!res.ok) throw new Error('Failed to fetch data');
				const data = await res.json();
				setCoin(data);
			} catch (error) {
				setError(error.message);
			} finally {
				setLoading(false);
			}
		};

		fetchCoin();
	}, [id]);

	// Get price change color
	const getChangeColor = (value) => {
		if (!value && value !== 0) return 'neutral';
		return value >= 0 ? 'positive' : 'negative';
	};

	if (loading) return <Spinner />;
	if (error) return <div className='error'>Error: {error}</div>;
	if (!coin) return <div className='not-found'>Coin not found</div>;

	return (
		<div className='coin-details-page'>
			{/* Header Section */}
			<header className='coin-header'>
				<div className='coin-basic-info'>
					<div className='coin-title'>
						<img
							src={coin.image?.large}
							alt={coin.name}
							className='coin-icon'
						/>
						<div>
							<h1>
								{coin.name} ({coin.symbol?.toUpperCase()})
							</h1>
							<p className='coin-rank'>Rank #{coin.market_cap_rank}</p>
						</div>
					</div>
					<div className='coin-price-section'>
						<div className='current-price'>
							<span className='price'>
								{formatPrice(coin.market_data?.current_price?.usd)}
							</span>
							<span
								className={`price-change ${getChangeColor(
									coin.market_data?.price_change_percentage_24h,
								)}`}>
								{formatPercent(coin.market_data?.price_change_percentage_24h)}
							</span>
						</div>
						<p className='price-btc'>
							1 {coin.symbol?.toUpperCase()} ={' '}
							{formatBTCPrice(coin.market_data?.current_price?.btc)} BTC
						</p>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<div className='coin-content'>
				{/* Left Column - Market Stats */}
				<div className='coin-stats'>
					<div className='stats-section'>
						<h2>Market Stats</h2>
						<div className='stats-grid'>
							<div className='stat-item'>
								<span className='stat-label'>Market Cap</span>
								<span className='stat-value'>
									{formatLargeNumber(coin.market_data?.market_cap?.usd)}
								</span>
							</div>
							<div className='stat-item'>
								<span className='stat-label'>24h Volume</span>
								<span className='stat-value'>
									{formatLargeNumber(coin.market_data?.total_volume?.usd)}
								</span>
							</div>
							<div className='stat-item'>
								<span className='stat-label'>Circulating Supply</span>
								<span className='stat-value'>
									{formatSupply(coin.market_data?.circulating_supply)}{' '}
									{coin.symbol?.toUpperCase()}
								</span>
							</div>
							<div className='stat-item'>
								<span className='stat-label'>Total Supply</span>
								<span className='stat-value'>
									{coin.market_data?.max_supply_infinite
										? 'Infinite'
										: `${formatSupply(
												coin.market_data?.total_supply,
										  )} ${coin.symbol?.toUpperCase()}`}
								</span>
							</div>
							<div className='stat-item'>
								<span className='stat-label'>All Time High</span>
								<div className='stat-detail'>
									<span className='stat-value'>
										{formatPrice(coin.market_data?.ath?.usd)}
									</span>
									<span
										className={`stat-change ${getChangeColor(
											coin.market_data?.ath_change_percentage?.usd,
										)}`}>
										{formatPercent(
											coin.market_data?.ath_change_percentage?.usd,
										)}
									</span>
								</div>
							</div>
							<div className='stat-item'>
								<span className='stat-label'>All Time Low</span>
								<div className='stat-detail'>
									<span className='stat-value'>
										{formatPrice(coin.market_data?.atl?.usd)}
									</span>
									<span
										className={`stat-change ${getChangeColor(
											coin.market_data?.atl_change_percentage?.usd,
										)}`}>
										{formatPercent(
											coin.market_data?.atl_change_percentage?.usd,
										)}
									</span>
								</div>
							</div>
						</div>
					</div>

					{/* Price Performance */}
					<div className='stats-section'>
						<h2>Price Performance</h2>
						<div className='performance-grid'>
							<div className='performance-item'>
								<span className='period'>1h</span>
								<span
									className={`change ${getChangeColor(
										coin.market_data?.price_change_percentage_1h_in_currency
											?.usd,
									)}`}>
									{formatPercent(
										coin.market_data?.price_change_percentage_1h_in_currency
											?.usd,
									)}
								</span>
							</div>
							<div className='performance-item'>
								<span className='period'>24h</span>
								<span
									className={`change ${getChangeColor(
										coin.market_data?.price_change_percentage_24h,
									)}`}>
									{formatPercent(coin.market_data?.price_change_percentage_24h)}
								</span>
							</div>
							<div className='performance-item'>
								<span className='period'>7d</span>
								<span
									className={`change ${getChangeColor(
										coin.market_data?.price_change_percentage_7d,
									)}`}>
									{formatPercent(coin.market_data?.price_change_percentage_7d)}
								</span>
							</div>
							<div className='performance-item'>
								<span className='period'>30d</span>
								<span
									className={`change ${getChangeColor(
										coin.market_data?.price_change_percentage_30d,
									)}`}>
									{formatPercent(coin.market_data?.price_change_percentage_30d)}
								</span>
							</div>
							<div className='performance-item'>
								<span className='period'>1y</span>
								<span
									className={`change ${getChangeColor(
										coin.market_data?.price_change_percentage_1y,
									)}`}>
									{formatPercent(coin.market_data?.price_change_percentage_1y)}
								</span>
							</div>
						</div>
					</div>

					{/* Coin Chart */}
					<div className='stats-section'>
						<h2>Coin Chart</h2>
						<CoinChart coinId={coin.id} />
					</div>

					{/* Categories */}
					{coin.categories && coin.categories.length > 0 && (
						<div className='stats-section'>
							<h2>Categories</h2>
							<div className='categories'>
								{coin.categories.slice(0, 5).map((category, index) => (
									<span key={index} className='category-tag'>
										{category}
									</span>
								))}
								{coin.categories.length > 5 && (
									<span className='category-tag more'>
										+{coin.categories.length - 5} more
									</span>
								)}
							</div>
						</div>
					)}
				</div>

				{/* Right Column - Info & Links */}
				<div className='coin-info'>
					{/* Description */}
					{coin.description?.en && (
						<div className='info-section'>
							<h2>About {coin.name}</h2>
							<div className='description'>
								{coin.description.en.length > 500
									? `${coin.description.en.substring(0, 500)}...`
									: coin.description.en}
							</div>
						</div>
					)}

					{/* Links */}
					<div className='info-section'>
						<h2>Links</h2>
						<div className='links'>
							{coin.links?.homepage?.[0] && (
								<a
									href={coin.links.homepage[0]}
									target='_blank'
									rel='noopener noreferrer'
									className='link-item'>
									🌐 Official Website
								</a>
							)}
							{coin.links?.blockchain_site?.[0] && (
								<a
									href={coin.links.blockchain_site[0]}
									target='_blank'
									rel='noopener noreferrer'
									className='link-item'>
									🔗 Blockchain Explorer
								</a>
							)}
							{coin.links?.subreddit_url && (
								<a
									href={coin.links.subreddit_url}
									target='_blank'
									rel='noopener noreferrer'
									className='link-item'>
									📱 Reddit Community
								</a>
							)}
							{coin.links?.repos_url?.github?.[0] && (
								<a
									href={coin.links.repos_url.github[0]}
									target='_blank'
									rel='noopener noreferrer'
									className='link-item'>
									💻 GitHub Repository
								</a>
							)}
						</div>
					</div>

					{/* Additional Info */}
					<div className='info-section'>
						<h2>Additional Information</h2>
						<div className='additional-info'>
							{coin.genesis_date && (
								<div className='info-item'>
									<span className='info-label'>Genesis Date:</span>
									<span className='info-value'>
										{new Date(coin.genesis_date).toLocaleDateString()}
									</span>
								</div>
							)}
							{coin.hashing_algorithm && (
								<div className='info-item'>
									<span className='info-label'>Hashing Algorithm:</span>
									<span className='info-value'>{coin.hashing_algorithm}</span>
								</div>
							)}
							{coin.sentiment_votes_up_percentage && (
								<div className='info-item'>
									<span className='info-label'>Community Sentiment:</span>
									<span className='info-value'>
										<span className='sentiment-up'>
											↑ {coin.sentiment_votes_up_percentage?.toFixed(1)}%
										</span>
										<span className='sentiment-down'>
											↓ {coin.sentiment_votes_down_percentage?.toFixed(1)}%
										</span>
									</span>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Footer */}
			<footer className='coin-footer'>
				<p>Last updated: {new Date(coin.last_updated).toLocaleString()}</p>
			</footer>
		</div>
	);
};

export default CoinDetailsPage;
