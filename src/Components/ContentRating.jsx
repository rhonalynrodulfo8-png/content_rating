import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0
    };
    this.handleLike = this.handleLike.bind(this);
    this.handleDislike = this.handleDislike.bind(this);
  }

  handleLike() {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }));
  }

  handleDislike() {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1
    }));
  }

  render() {
    return (
      <React.Fragment>
        <div className='content-rating'></div>
        <p>
         React is an open-source JavaScript library developed by Facebook for building fast and interactive user interfaces, especially single-page applications.<br></br>
          It uses a component-based architecture and a virtual DOM to efficiently update and render UI elements based on data changes.
        </p>
        <div className='rating-buttons'>
          <button className='like-button' onClick={this.handleLike}>
            Like ({this.state.likes})
          </button>
          <button className='dislike-button' onClick={this.handleDislike}>
            Dislike ({this.state.dislikes})
          </button>
        </div>
      </React.Fragment>
    );
  }
}

export default ContentRating;