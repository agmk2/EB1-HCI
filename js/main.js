$(document).ready(function () {

    /* =========================================
       LÓGICA PÁGINA 1: ALMANAQUE DE PLANTAS
       ========================================= */
    const datosPlantas = {
        tomate: {
            nombre: "Tomate",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Tomate",
            riego: "Cada 2 días, directo a la base sin mojar las hojas.",
            requisitos: "Sol directo (6-8 horas diarias) y tierra rica en compost.",
            cuidados: "Colocar tutores para sostener el tallo y podar brotes laterales.",
            siembra: "Primavera y principios de verano.",
            cosecha: "70 a 90 días después del trasplante.",
            plagas: "Pulgón y mosca blanca.",
            consejo: "Plantar albahaca cerca ayuda a repeler insectos de forma natural."
        },
        lechuga: {
            nombre: "Lechuga",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Lechuga",
            riego: "Frecuente y ligero para mantener la tierra húmeda sin encharcar.",
            requisitos: "Semisombra o sol suave (4-5 horas) y suelo esponjoso.",
            cuidados: "Evitar calor extremo para que no espigue antes de tiempo.",
            siembra: "Todo el año en climas templados.",
            cosecha: "45 a 60 días.",
            plagas: "Caracoles y babosas.",
            consejo: "Puedes cosechar solo las hojas exteriores para que siga creciendo."
        },
        albahaca: {
            nombre: "Albahaca",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Albahaca",
            riego: "Diario en verano, siempre con buen drenaje.",
            requisitos: "Mucho sol y protección contra el viento frío.",
            cuidados: "Cortar las flores apenas aparezcan para que no pierda sabor.",
            siembra: "Primavera y verano.",
            cosecha: "30 a 45 días.",
            plagas: "Trips y pulgón.",
            consejo: "Ideal para cultivar en los bordes de las camas de cultivo."
        },
        zanahoria: {
            nombre: "Zanahoria",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Zanahoria",
            riego: "Constante durante la germinación; luego moderado.",
            requisitos: "Tierra suelta, profunda y libre de piedras.",
            cuidados: "Aclarar brotes dejando 5 cm entre cada planta.",
            siembra: "Otoño y primavera.",
            cosecha: "80 a 100 días.",
            plagas: "Mosca de la zanahoria.",
            consejo: "No trasplantar; sembrar siempre directo en la tierra definitiva."
        },
        fresa: {
            nombre: "Fresa",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Fresa",
            riego: "Regular sin mojar los frutos para evitar hongos.",
            requisitos: "Sol directo y sustrato ligeramente ácido.",
            cuidados: "Colocar paja alrededor para que la fruta no toque la tierra.",
            siembra: "Finales de invierno o primavera.",
            cosecha: "90 a 120 días.",
            plagas: "Araña roja y pájaros.",
            consejo: "Se reproduce fácilmente mediante los estolones que genera."
        },
        menta: {
            nombre: "Menta",
            img: "https://placehold.co/150x150/F2F4F4/2C3E50?text=Menta",
            riego: "Abundante, prefiere humedad constante.",
            requisitos: "Semisombra y suelo húmedo.",
            cuidados: "Cultivar en maceta o contenedor para evitar que invada todo el huerto.",
            siembra: "Primavera u otoño.",
            cosecha: "Todo el año una vez establecida.",
            plagas: "Oidio (hongo blanco) si hay poca ventilación.",
            consejo: "Podar regularmente estimula brotes más aromáticos."
        }
    };

    // Al hacer clic en una planta del almanaque
    $(".planta-card").on("click", function () {
        $(".planta-card").removeClass("seleccionada");
        $(this).addClass("seleccionada");

        const clave = $(this).data("planta");
        const p = datosPlantas[clave];

        $("#ficha-img").attr("src", p.img);
        $("#ficha-nombre").text(p.nombre);
        $("#ficha-riego").text(p.riego);
        $("#ficha-requisitos").text(p.requisitos);
        $("#ficha-cuidados").text(p.cuidados);

        $("#extra-siembra").text(p.siembra);
        $("#extra-cosecha").text(p.cosecha);
        $("#extra-plagas").text(p.plagas);
        $("#extra-consejo").text(p.consejo);

        // Oculta los detalles extra al cambiar de planta
        $("#detalles-extra").slideUp(150);
        $("#btn-mas-detalles").text("Ver más detalles");
    });

    // Botón para desplegar/ocultar detalles adicionales
    $("#btn-mas-detalles").on("click", function () {
        $("#detalles-extra").slideToggle(200, function () {
            const visible = $(this).is(":visible");
            $("#btn-mas-detalles").text(visible ? "Ocultar detalles" : "Ver más detalles");
        });
    });


    /* =========================================
       LÓGICA PÁGINA 3: HORARIO PERSONAL
       ========================================= */
    const horas = ["08:00 - 10:00", "10:00 - 12:00", "14:00 - 16:00", "16:00 - 18:00"];

    const datosPersonas = {
        persona1: {
            nombre: "Persona 1",
            rol: "Encargado de parcela A - Turno mañana",
            foto: "https://placehold.co/120x120/4FC3F7/FFFFFF?text=P1",
            // Matriz: [filaHora][colDia (0=Lun .. 4=Vie)]
            horario: [
                ["Ocupado (Riego)", "", "Ocupado (Riego)", "", "Ocupado (Compost)"],
                ["", "Ocupado (Poda)", "", "", ""],
                ["", "", "Ocupado (Siembra)", "", ""],
                ["", "", "", "Ocupado (Limpieza)", ""]
            ]
        },
        persona2: {
            nombre: "Persona 2",
            rol: "Encargada de semillero - Turno tarde",
            foto: "https://placehold.co/120x120/4FC3F7/FFFFFF?text=P2",
            horario: [
                ["", "", "", "Ocupado (Riego)", ""],
                ["Ocupado (Semillero)", "", "", "", ""],
                ["", "Ocupado (Cosecha)", "", "Ocupado (Cosecha)", ""],
                ["", "", "Ocupado (Riego)", "", "Ocupado (Orden)"]
            ]
        },
        persona3: {
            nombre: "Persona 3",
            rol: "Mantenimiento de herramientas",
            foto: "https://placehold.co/120x120/4FC3F7/FFFFFF?text=P3",
            horario: [
                ["", "Ocupado (Inventario)", "", "", ""],
                ["", "", "Ocupado (Taller)", "", "Ocupado (Taller)"],
                ["Ocupado (Riego)", "", "", "", ""],
                ["", "", "", "", "Ocupado (Cierre)"]
            ]
        }
    };

    function cargarHorario(clavePersona) {
        const persona = datosPersonas[clavePersona];
        $("#perfil-nombre").text(persona.nombre);
        $("#perfil-rol").text(persona.rol);
        $("#perfil-foto").attr("src", persona.foto);

        let htmlFilas = "";
        for (let i = 0; i < horas.length; i++) {
            htmlFilas += `<tr><td class="col-hora">${horas[i]}</td>`;
            for (let j = 0; j < 5; j++) {
                const actividad = persona.horario[i][j];
                if (actividad !== "") {
                    htmlFilas += `<td class="ocupado">${actividad}</td>`;
                } else {
                    htmlFilas += `<td>Libre</td>`;
                }
            }
            htmlFilas += `</tr>`;
        }
        $("#cuerpo-horario").html(htmlFilas);
    }

    // Si estamos en la página de horarios, carga Persona 1 al abrir
    if ($("#selector-persona").length) {
        cargarHorario("persona1");

        $("#selector-persona").on("change", function () {
            cargarHorario($(this).val());
        });
    }
});