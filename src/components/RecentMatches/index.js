import './index.css'

const RecentMatches = props => {
    const {recentMatches} = props
    const {competingTeamLogo, competingTeam, result, matchStatus} = recentMatches
    const matchStatusClass = matchStatus === "Won" ? 'won': 'lost'
    return <li className='recent-match'>
        <img src={competingTeamLogo} alt={competingTeam} className='recent-matches-logo'/>
        <h3 className='rm-name'>{competingTeam}</h3>
        <p className='rm-result'>{result}</p>
        <p className={`${matchStatusClass} matchStatus`}>{matchStatus}</p>
    </li> 
}

export default RecentMatches