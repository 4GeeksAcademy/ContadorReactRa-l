import React from "react";
import PropTypes from "prop-types";

const Dígito = (props) => {
   return (
      <div className="text-white m-1 rounded fw-bold d-flex align-items-center justify-content-center"
         style={{ 
                width: "120px", 
                height: "180px", 
                backgroundColor: "#1c1c1c",
                fontSize: "100px",
                border: "1px solid #333",}}>
         {props.contenido}
      </div>
   );
};

Dígito.propTypes = {
   contenido: PropTypes.any.isRequired
};

export default Dígito;