import Button from './Button'

function HelloWorldTailwind(){

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-4xl font-bold text-blue-600">
                    Hola mundo
                </h1>
                <p className="text-gray-500 mt-6">
                    Este es un componente simple usando Tailwind CSS
                </p>
                <Button
                    type="primary"
                    text="Click me!"
                    onClick={()=> alert("You clicked me!")} 
                />
                <Button
                    type="secondary"
                    text="Secondary Button"
                    onClick={() => alert("You clicked a secondaty button!")}
                />
                <Button
                    type="danger"
                    text="Peligro!!"
                    onClick={() => console.log("Soy un botón rojo")}
                />
                <Button
                    type="success"
                    text="exito"
                    onClick={() => alert("You clicked a secondaty button!")}
                />
                <Button
                    type="warning"
                    text="ojo cuidado"
                    onClick={() => alert("You clicked a secondaty button!")}
                />
            </div>
        </div>
    )

}



export default HelloWorldTailwind

