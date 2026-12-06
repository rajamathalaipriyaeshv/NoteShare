import { useLocation } from "react-router-dom"

function Home(){

    const location = useLocation()
    const data = location.data;

    return(
        <>
            <h1>{data.name}</h1>
        </>
    )
}

export default Home