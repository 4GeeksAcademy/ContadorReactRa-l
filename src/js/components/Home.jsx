import React from "react";
import Dígito from "./Dígito.jsx";

const Home = ({ counter }) => {

    const s6 = Math.floor(counter / 100000) % 10;
    const s5 = Math.floor(counter / 10000) % 10;
    const s4 = Math.floor(counter / 1000) % 10;
    const s3 = Math.floor(counter / 100) % 10;
    const s2 = Math.floor(counter / 10) % 10;
    const s1 = Math.floor(counter / 1) % 10;

    return (
        <div className="container-fluid bg-black d-flex justify-content-center p-3">
            <Dígito contenido={<i className="far fa-clock"></i>} />
            <Dígito contenido={s6} />
            <Dígito contenido={s5} />
            <Dígito contenido={s4} />
            <Dígito contenido={s3} />
            <Dígito contenido={s2} />
            <Dígito contenido={s1} />
        </div>
    );
};

export default Home;