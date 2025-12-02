export const ContactPage = () => {
    const handleSubmit = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;
        const message = e.target.message.value;

        // Abrir el cliente de correo con los datos del formulario
        window.location.href = `mailto:Lauragavilansabiote@hotmail.com?subject=Mensaje de ${name}&body=${encodeURIComponent(
            `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
        )}`;
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-bold mb-6 text-center">Contacta</h1>

                {/* <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                    <input
                        name="name"
                        type="text"
                        placeholder="Nombre"
                        className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:grey-600"
                        required
                    />
                    <input
                        name="email"
                        type="email"
                        placeholder="Correo electrónico"
                        className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:grey-600"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Mensaje"
                        rows="4"
                        className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:grey-600 resize-none"
                        required
                    ></textarea>

                    <button
                        type="submit"
                        className="border font-bold rounded-lg px-4 py-2 mt-2 focus:grey-600 transition text-sm"
                    >
                        Enviar
                    </button>
                </form> */}

                {/* Información adicional */}
                <div className="flex flex-wrap justify-center items-center text-sm gap-4">
                    <p>
                        <span className="font-bold">Email:{" "}</span>
                        <a
                            href="mailto:Lauragavilansabiote@hotmail.com"
                            className="hover:underline"
                        >
                            Lauragavilansabiote@hotmail.com
                        </a>
                    </p>
                    <p>
                        <span className="font-bold">Teléfono:{" "}</span>
                        <a href="tel:+34649846617" className="hover:underline">
                            +34 649 846 617
                        </a>
                    </p>
                    <p className="mt-2">
                        <span className="font-bold">Sígueme en redes:{" "}</span>
                        <a
                            href="https://www.linkedin.com/in/laura-gavil%C3%A1n-sabiote-63360712b"
                            className="0 hover:underline ml-1"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                        ,{" "}
                        <a
                            href="https://github.com/laura-gavilan"
                            className=" hover:underline ml-1"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};
