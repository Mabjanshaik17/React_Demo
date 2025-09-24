function Food(){
    const food1="Kebab";
    const food2="chicken";
    const food3="ice-cream";

    return(
        <>
        <h2>Food Menu</h2>
        <ul>
            <li>Biryani</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
            <li>{food3.toLowerCase()}</li>
        </ul>
        </>
    )
        
}
 export default Food;
