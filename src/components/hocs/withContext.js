import React, { useContext } from "react";

import AppContext from "../contexts/AppContext";

const withContext = () => (WrappedComponent) => {
  function WithContext(props) {
    const { currentUser, updateModel } = useContext(AppContext)

    return (
      <WrappedComponent {...props} context={{ currentUser, updateModel }} />
    )

  }

  return WithContext
}


export default withContext