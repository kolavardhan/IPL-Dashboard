import './index.css'

const LatestMatch = (props) => {
    const {latestMatchDetails} = props
    return (
        <div className='latest-matches-card'>
            <div className='lm-1'>
                <h2 className='lm1-title'>{latestMatchDetails.competingTeam}</h2>
                <p className='lm1-date'>{latestMatchDetails.date}</p>
                <p className='lm1-venue'>{latestMatchDetails.venue}</p>
                <p className='lm1-result'>{latestMatchDetails.result}</p>
            </div>
            <div className='lm-2'>
                <img src={latestMatchDetails.competingTeamLogo} alt={latestMatchDetails.competingTeam} className='competingTeamLogo'/>
            </div>
            <div className='lm-3'>
                <h3 className='lm3-firstInnings-title'>First Innings</h3>
                <p className='lm3-firstInnings'>{latestMatchDetails.firstInnings}</p>
                <h3 className='lm3-SecondInnings-title'>Second Innings</h3>
                <p className='lm3-SecondInnings'>{latestMatchDetails.secondInnings}</p>
                <h3 className='lm3-manOfTheMatch-title'>Man Of The Match</h3>
                <p className='lm3-manOfTheMatch'>{latestMatchDetails.manOfTheMatch}</p>
                <h3 className='lm3-umpires-title'>Umpires</h3>
                <p className='lm3-umpires'>{latestMatchDetails.umpires}</p>
            </div>
        </div>
    )
}

export default LatestMatch