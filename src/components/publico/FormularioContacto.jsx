import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button, Form } from "@heroui/react";
import { toast } from "sonner";

import CampoFormulario from "../comunes/CampoFormulario";
import { contactoSchema } from "../../schemas/contacto/contactoSchema";
import { contactoService } from "../../services/contactoService";

const valoresIniciales = {
  nombre: "",
  telefono: "",
  email: "",
  mensaje: "",
};

export function FormularioContacto() {
  // Configura el formulario, su validación y los estados necesarios para manejarlo.
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactoSchema),
    defaultValues: valoresIniciales,
  });

  const mutation = useMutation({
    mutationFn: contactoService.enviarContacto,
    /* El backend responde con un 204 (No content), indicando que la solicitud se procesó correctamente, pero sin devolver contenido.
    Por eso, no es necesario recibir ni procesar datos en "onSuccess". */
    onSuccess: () => {
      reset(valoresIniciales);

      toast.success("Consulta enviada", {
        description: "Tu mensaje fue enviado correctamente.",
      });
    },

    onError: (error) => {
      const respuesta = error?.response?.data;

      if (respuesta?.erroresValidacion) {
        Object.entries(respuesta.erroresValidacion).forEach(
          ([campo, mensaje]) => {
            setError(campo, {
              type: "server",
              message: mensaje,
            });
          },
        );

        return;
      }

      toast.error("No se pudo enviar tu consulta", {
        description:
          respuesta?.mensaje ??
          "Ocurrió un problema al enviar tu mensaje. Intentá nuevamente más tarde.",
      });
    },
  });

  const onSubmit = (datos) => {
    mutation.mutate(datos);
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex h-full flex-col space-y-5 border border-hierro-800 bg-hierro-900/50 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Controller
          name="nombre"
          control={control}
          render={({ field }) => (
            <CampoFormulario
              label="Nombre"
              placeholder="Tu nombre"
              autoComplete="name"
              registration={field}
              error={errors.nombre?.message}
            />
          )}
        />

        <Controller
          name="telefono"
          control={control}
          render={({ field }) => (
            <CampoFormulario
              label="Teléfono"
              type="tel"
              placeholder="+54 9 11 0000-0000"
              autoComplete="tel"
              registration={field}
              error={errors.telefono?.message}
            />
          )}
        />
      </div>

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <CampoFormulario
            label="Email"
            type="email"
            placeholder="tu@email.com"
            autoComplete="email"
            registration={field}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        name="mensaje"
        control={control}
        render={({ field }) => (
          <CampoFormulario
            label="Mensaje"
            multiline
            rows={4}
            className="flex w-full flex-1 flex-col"
            controlClassName="min-h-28 flex-1"
            registration={field}
            error={errors.mensaje?.message}
            placeholder="Contanos qué estás buscando"
          />
        )}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isDisabled={mutation.isPending}
      >
        {mutation.isPending ? "Enviando..." : "Enviar mensaje"}
      </Button>
    </Form>
  );
}

export default FormularioContacto;
