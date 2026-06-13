export default function Image() {
    const imageUrl = "https://images.steamusercontent.com/ugc/2059886496680429311/8956AF40B32C7FAB1904296EEA0DC8F2E6098B8B/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false";
    const imageDescription = "Опис зображення";

    return <img src={imageUrl} alt={imageDescription} width="500px"/>;
}