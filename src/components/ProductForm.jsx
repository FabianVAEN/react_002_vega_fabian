import Button from './Button'
import InputComponent from './InputComponent'

export default function ProductForm({ 
  onSubmit,
  onCancel
}){

  async function handleOnSubmit(e){
    e.preventDefault()
    console.log("Presionaste guardar")
    onSubmit()
  }

  return(
    <div className='bg-gray-100 rounded-lg shadow-md p-2'>
      <form onSubmit={handleOnSubmit}>
        <div>
          <InputComponent
            label="Nombre: "
          />
          <InputComponent
            label="Precio: "/>
          <Button
            buttonType="submit"
            type="primary"
            text="Guardar"
            disabled={false}
            />
          <Button
            text="Cancelar"
            type="danger"
            onClick={onCancel}
            disabled={false}
            buttonType="button"
          />
        </div>
      </form>
    </div>
  )
}

//Product fomra a de recibir dos acciones que se pueden dictar desde afuera