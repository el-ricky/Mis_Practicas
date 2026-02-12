const baseDeDatosCloud = 
[
    { nombre: "Amazon EC2",              tipo: "IaaS", estado: "Activo",    costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo",    costo: 12.50 },
    { nombre: "Heroku App Server",       tipo: "PaaS", estado: "Inactivo",  costo: 0.00 },
    { nombre: "Azure Virtual Machines",  tipo: "IaaS", estado: "Activo",    costo: 40.00 }
];

const cargarServicios=()=> 
    {

    //obtengo el div contenedor
    const contenedor = document.getElementById("contenedor-servicios")

    // limpiar para evitar duplicados
    contenedor.innerHTML= ""

    //recorremos el arreglo 
    baseDeDatosCloud.forEach((Apps)=>{

        //decidir el estado del servicio
        let estadoApp="";

        if(Apps.estado==="Activo")
        {
            estadoApp= "activo";
        }
        else
        {
            estadoApp="inactivo";
        }


        const tarjeta= `<div class = "card"> 
        <h3> ${Apps.nombre} </h3> 
        <p class="tipo"> Tipo: ${Apps.tipo} </p>
        <p> Estado: <span class="${estadoApp}"> ${Apps.estado} </span></p>
        <p> Costo: ${Apps.costo} </p> </div>     
        `;

        contenedor.innerHTML+= tarjeta;
    })

}