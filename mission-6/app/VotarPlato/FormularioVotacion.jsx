
export default function FormularioVotacion(){

    return(
        <>
       {/* <form onSubmit={handleSubmit(handleClick_Crear)}>
            <h3>Vota por un plato:</h3>
                <div className="radioButtons">
                    {ListaEstados?.map((estados) =>(
                        <label key={estados.id}>
                            <input type="radio" value={estados.id} {...register("estado")} />
                            {estados.estado}
                        </label>
                    ))}
                </div>

                <button type="submit" disabled={crearPersonaje.isPending}>
                    {crearPersonaje.isPending ? "Creando…" : "Crear usuario"}
                </button>
                    {crearPersonaje.isSuccess && !isDirty && (<p className="mensaje-exito" role="alert">Personaje creado correctamente.</p>)}
                    {isDirty && (<p className="mensaje-sucio" role="alert">Los datos no han sido guardados</p>)}
                    {crearPersonaje.isError && <p className="mensaje-error" role="alert">{crearPersonaje.error?.message}</p>}
                </form>*/}
        </>
    )
}
