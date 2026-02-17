import { Link } from 'react-router-dom'
import './index.css'

const TeamCard = (props) => {
    const {teamCardData} = props
    const {id, teamImageUrl, name} = teamCardData
    return (
        <Link to={`ipl/${id}`} className='teamCardLink'>
            <li className="teamCardItem">
                <img
                  src={teamImageUrl}
                  alt={name}
                  className="teamCard-img"
                />
                <p className="teamCard-name">{name}</p>
            </li>
        </Link>
    ) 
}

export default TeamCard