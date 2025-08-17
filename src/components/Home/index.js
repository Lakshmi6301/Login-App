// Write your code here
import {Component} from 'react'
import Message from '../Message'
import Login from '../Login'
import Logout from '../Logout'
import './index.css'

class Home extends Component {
  state = {
    isLoggedIn: false,
  }

  onLogin = () => {
    this.setState({isLoggedIn: true})
  }

  onLogout = () => {
    this.setState({isLoggedIn: false})
  }

  render() {
    const {isLoggedIn} = this.state
    return (
      <div className="home-container">
        <div className="card-container">
          <Message isLoggedIn={isLoggedIn} />
          {isLoggedIn ? (
            <Logout logout={this.onLogout} />
          ) : (
            <Login login={this.onLogin} />
          )}
        </div>
      </div>
    )
  }
}

export default Home
