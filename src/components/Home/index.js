import {Component} from 'react'
import {Oval} from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {
    isLoading: true,
    teamCardList: [],
  }

  componentDidMount() {
    this.getTeamCardData()
  }

  getTeamCardData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()

    const formattedData = data.teams.map(eachTeam => ({
      id: eachTeam.id,
      name: eachTeam.name,
      teamImageUrl: eachTeam.team_image_url,
    }))

    this.setState({
      teamCardList: formattedData,
      isLoading: false,
    })
  }

  render() {
    const {teamCardList, isLoading} = this.state

    return (
      <div className="home-bg">
        <div className="home-card">
          <div className="logo-title-box">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="logo"
            />
            <h1 className="logo-title">IPL Dashboard</h1>
          </div>
            <div className='loader-teamCard-box'>
                {isLoading ? (
            <div data-testid="loader" className='loader-box'>
              <Oval height={50} width={50} color="#ffffff" />
            </div>
          ) : (
            <ul className="teamCard-container">
              {teamCardList.map(eachTeam => (
                <TeamCard key={eachTeam.id} teamCardData={eachTeam} />
              ))}
            </ul>
          )}
            </div>
        </div>
      </div>
    )
  }
}

export default Home
