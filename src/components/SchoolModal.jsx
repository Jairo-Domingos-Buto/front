import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';
import { Cross2Icon, ChevronDownIcon } from '@radix-ui/react-icons';

export default function SchoolModal({ open, onOpenChange, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    type: '',
    fullName: '',
    description: '',
    primaryPhone: '',
    secondaryPhone: '',
    address: '',
    academicLevel: '',
    longitude: '',
    latitude: '',
    logo: null,
    cover: null,
  });

  const handleFile = (field, file) =>
    setForm((prev) => ({ ...prev, [field]: file }));
  const handleChange = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return alert('Nome da Escola é obrigatório');
    onSubmit?.(form);
    onOpenChange(false);
    setForm({
      name: '',
      type: '',
      fullName: '',
      description: '',
      primaryPhone: '',
      secondaryPhone: '',
      address: '',
      academicLevel: '',
      longitude: '',
      latitude: '',
      logo: null,
      cover: null,
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-40" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 grid w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 gap-4 border border-gray-200 bg-white p-6 shadow-lg sm:rounded-lg max-h-[90vh] overflow-y-auto"
          aria-describedby="dialog-description"
        >
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <Dialog.Title className="text-lg font-semibold leading-none tracking-tight">
              Adicionar Nova Escola
            </Dialog.Title>
            <Dialog.Description
              id="dialog-description"
              className="text-sm text-gray-500"
            >
              Preencha os dados da nova escola.
            </Dialog.Description>
          </div>

          <form onSubmit={submit} className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Nome da Escola
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Tipo</label>

                {/* Radix Select */}
                <Select.Root
                  value={form.type}
                  onValueChange={(v) => handleChange('type', v)}
                >
                  <Select.Trigger className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 px-3 py-2 text-sm">
                    <Select.Value placeholder="Selecione o tipo" />
                    <Select.Icon>
                      <ChevronDownIcon />
                    </Select.Icon>
                  </Select.Trigger>

                  <Select.Content className="rounded-md border border-gray-300 bg-white shadow">
                    <Select.Viewport className="p-1">
                      <Select.Item
                        value="Publica"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Pública
                      </Select.Item>
                      <Select.Item
                        value="Privada"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Privada
                      </Select.Item>
                      <Select.Item
                        value="Particular"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Particular
                      </Select.Item>
                    </Select.Viewport>
                  </Select.Content>
                </Select.Root>

                {/* Input que reflete o valor selecionado */}
                <input
                  readOnly
                  aria-readonly
                  value={form.type}
                  placeholder="Valor selecionado aparecerá aqui"
                  className="mt-2 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium">
                Nome Completo
              </label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className="flex h-10 w-full rounded-md border border-gray-300  px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Descrição
              </label>
              <textarea
                id="description"
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Descrição da escola..."
                className="flex min-h-[80px] w-full rounded-md border-gray-300  border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="primaryPhone" className="text-sm font-medium">
                  Telefone Principal
                </label>
                <input
                  id="primaryPhone"
                  value={form.primaryPhone}
                  onChange={(e) => handleChange('primaryPhone', e.target.value)}
                  className="flex h-10 w-full rounded-md border-gray-300  border px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="secondaryPhone" className="text-sm font-medium">
                  Telefone Secundário
                </label>
                <input
                  id="secondaryPhone"
                  value={form.secondaryPhone}
                  onChange={(e) =>
                    handleChange('secondaryPhone', e.target.value)
                  }
                  className="flex h-10 w-full rounded-md border-gray-300  border px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="address" className="text-sm font-medium">
                Endereço
              </label>
              <input
                id="address"
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="flex h-10 w-full rounded-md border-gray-300  border px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nível Acadêmico</label>

                {/* Radix Select */}
                <Select.Root
                  value={form.academicLevel}
                  onValueChange={(v) => handleChange('academicLevel', v)}
                >
                  <Select.Trigger className="flex h-10 w-full items-center justify-between border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <Select.Value placeholder="Selecione o nível" />
                    <Select.Icon>
                      <ChevronDownIcon />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Content className="rounded-md border border-gray-300 bg-white shadow">
                    <Select.Viewport className="p-1">
                      <Select.Item
                        value="Primario"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Primário
                      </Select.Item>
                      <Select.Item
                        value="Secundario"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Secundário
                      </Select.Item>
                      <Select.Item
                        value="Superior"
                        className="px-3 py-2 rounded hover:bg-gray-100"
                      >
                        Superior
                      </Select.Item>
                    </Select.Viewport>
                  </Select.Content>
                </Select.Root>

                {/* Input que reflete o valor selecionado */}
                <input
                  readOnly
                  value={form.academicLevel}
                  placeholder="Valor selecionado aparecerá aqui"
                  className="mt-2 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="longitude" className="text-sm font-medium">
                  Longitude
                </label>
                <input
                  id="longitude"
                  value={form.longitude}
                  onChange={(e) => handleChange('longitude', e.target.value)}
                  placeholder="-8.8390"
                  className="flex h-10 w-full border-gray-300  rounded-md border px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="latitude" className="text-sm font-medium">
                  Latitude
                </label>
                <input
                  id="latitude"
                  value={form.latitude}
                  onChange={(e) => handleChange('latitude', e.target.value)}
                  placeholder="13.2344"
                  className="flex h-10 w-full border-gray-300  rounded-md border px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium">Logo da Escola</label>
                <label className="border-2 border-gray-300  border-dashed rounded-lg p-4 text-center cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFile('logo', e.target.files?.[0] ?? null)
                    }
                  />
                  <svg
                    className="h-8 w-8 mx-auto mb-2 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                    />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" x2="12" y1="3" y2="15" />
                  </svg>
                  <p className="text-sm text-gray-500">
                    Clique para adicionar logo
                  </p>
                  {form.logo && (
                    <p className="text-xs mt-2 text-gray-600">
                      {form.logo.name}
                    </p>
                  )}
                </label>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium">Imagem de Capa</label>
                <label className="border-2 border-gray-300  border-dashed rounded-lg p-4 text-center cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFile('cover', e.target.files?.[0] ?? null)
                    }
                  />
                  <svg
                    className="h-8 w-8 mx-auto mb-2 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                    />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" x2="12" y1="3" y2="15" />
                  </svg>
                  <p className="text-sm text-gray-500">
                    Clique para adicionar imagem
                  </p>
                  {form.cover && (
                    <p className="text-xs mt-2 text-gray-600">
                      {form.cover.name}
                    </p>
                  )}
                </label>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium border px-4 py-2"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium bg-indigo-600 text-white px-4 py-2"
              >
                Adicionar
              </button>
            </div>
          </form>

          <Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100">
            <Cross2Icon />
            <span className="sr-only">Fechar</span>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
