import {Component} from 'react'
import {useParams} from 'react-router-dom'
import {Oval} from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import './index.css'
import RecentMatches from '../RecentMatches'

const teamGradients = {
  RCB: 'rcb',
  CSK: 'csk',
  MI: 'mi',
  KKR: 'kkr',
  DC: 'dc',
  RR: 'rr',
  SH: 'sh',
  KXP: 'kxp'
}

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamMatch: {},
  }

  componentDidMount() {
    this.getTeamMatchData()
  }

  getTeamMatchData = async () => {
    const {id} = this.props
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const {latest_match_details,recent_matches,team_banner_url} = data
    const updatedData = {
        teamBannerUrl: team_banner_url,
        latestMatchDetails: {
            id: latest_match_details.id,
            competingTeam: latest_match_details.competing_team,
            competingTeamLogo: latest_match_details.competing_team_logo,
            date: latest_match_details.date,
            venue: latest_match_details.venue,
            result: latest_match_details.result,
            firstInnings: latest_match_details.first_innings,
            secondInnings: latest_match_details.second_innings,
            manOfTheMatch: latest_match_details.man_of_the_match,
            umpires: latest_match_details.umpires,
            matchStatus: latest_match_details.match_status,
        },
        recentMatches: recent_matches.map(eachItem => ({
            id: eachItem.id,
            competingTeam: eachItem.competing_team,
            competingTeamLogo: eachItem.competing_team_logo,
            date: eachItem.date,
            venue: eachItem.venue,
            result: eachItem.result,
            firstInnings: eachItem.first_innings,
            secondInnings: eachItem.second_innings,
            manOfTheMatch: eachItem.man_of_the_match,
            umpires: eachItem.umpires,
            matchStatus: eachItem.match_status,
        })),
    }
    this.setState({
      teamMatch: updatedData,
      isLoading: false,
    })
  }

  render() {
    const {id} = this.props
    const gradientClass = teamGradients[id]
    const {teamMatch, isLoading} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatch
    return <>
        {isLoading ? (
            <div data-testid="loader" className={`loader-box ${gradientClass}`}>
              <Oval height={50} width={50} color="#ffffff" />
            </div>
        ): (
            <div className={`teamMatches-bg ${gradientClass}`}>
                <img src={teamBannerUrl} alt={`${id}Banner`} className='teamBanner-img'/>
                <p className='teamMatches-text'>Latest Matches</p>
                <LatestMatch key={latestMatchDetails.key} latestMatchDetails={latestMatchDetails}/>
                <ul className='recent-matches-container'>
                    {recentMatches.map((eachItem) => <RecentMatches key={eachItem.id} recentMatches={eachItem}/>)}
                </ul>
            </div>
        )}
    </>
  }
}

const TeamMatchesWrapper = () => {
  const {id} = useParams()
  return <TeamMatches id={id} />
}

export default TeamMatchesWrapper
