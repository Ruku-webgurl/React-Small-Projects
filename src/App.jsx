import Home from "./component/Home"
import "./App.css"


const App = () => {
    return (
        <>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Home
                        key={index}
                        title="Amazing Card"
                        description="This is a cool-looking card component using React and Tailwind CSS."
                        image="https://i.pinimg.com/736x/0f/18/35/0f1835d251806ded176f372bce0aae56.jpg"
                        link={`https://example.com/project/${index}`}
                    />
                ))}
            </div>

        </>
    )
}

export default App