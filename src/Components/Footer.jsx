import React from "react";
import { UserContext } from "../App";

class Footer extends React.Component {

    render(){

        // console.log(this.props);

        let date=new Date();
        
        return(
            <footer>
                {/* receives the value through consumer class tag */}
                <UserContext.Consumer>
                    {
                        // use the value thorugh anonymous function
                        ({user}) => {
                            return(
                                <h1>{user.uName} - {date.getFullYear()}</h1>
                            )
                        }
                    }
                </UserContext.Consumer>
            </footer>
        )
    }

}

export default Footer