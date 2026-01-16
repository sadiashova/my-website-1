import React from 'react';
const Root = () => {
    return (
        <div>
          <Header></Header>
          <Outlet></Outlet>
        </div>
    );
};

export default Root;