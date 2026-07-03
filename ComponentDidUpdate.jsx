import React, { Component } from 'react'

class ComponentDidUpdate extends Component {
    constructor(){
        super();
        console.log("Constructor")
        this.state={
            count: 0
        }
    }
    componentDidUpdate(prevState,prevProps,snapshot){
        console.log("Componenet did update", prevState.count)
    }
  render() {
    console.log("render")
    return (
      <>
        <h2> Componenet did update \ life cycle method</h2>
        <h3>hallo, {this.state.count}</h3>
        <button onClick={()=>this.setState({count:1})}>click me</button>
      </>
    )
  }
}

export default ComponentDidUpdate
