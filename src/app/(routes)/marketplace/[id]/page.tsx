'use client'

import viewic from "../../../../../public/icons/viewic.png";
import Image from "next/image";
import {
  FileText,
  Calendar,
  ThermometerSun,
  Droplet,
  Globe,
  CircleCheckBig,
  ChevronDown,
  Package,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import ModalFormPrice, { ContactFormData } from "@/components/UI/ModalFormPrice";
import { downloadFormData } from "@/utils/downloadJson";

const PageItem = () => {
  return (
    <div className="p-4 grid">
      <div className="flex gap-8">
        <ViewCharacteristics />
        <PricePanel />
      </div>
    </div>
  );
};

export default PageItem;

export const ViewCharacteristics = () => {
  return (
    <div className="w-[852px] h-[439px] rounded-2xl border border-gray-300 p-6">
      <div className="flex gap-8">
        <div className="flex flex-col items-center gap-4 flex-shrink-0">
          <div className="w-[307px] h-[307px] bg-[#EFF6FF] rounded-2xl flex justify-center items-center">
            <Image src={viewic} alt="viev" width={100} height={100} />
          </div>
          <span className="text-gray-500 text-[12px] text-wrap w-[307] text-center">
            Премиум-класс амфотерный ПАВ, полученный из кокосового масла и
            диметиламинопропиламина.
            <br />
            Отличный бустер пены и загуститель с исключительной мягкостью.
          </span>
        </div>

        <div className="flex-1">
          <span className="text-black text-[16px] font-bold block mb-6">
            Ключевые характеристики
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-start gap-2  rounded-lg  transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">INCI название</span>
                <span className="text-black text-[14px] font-medium">
                  Кокамидопропил бетаин
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">CAS номер</span>
                <span className="text-black text-[14px] font-medium">
                  61789-40-0
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid">
                <span className="text-gray-500 text-[12px]">EC номер</span>
                <span className="text-black text-[14px] font-medium">
                  263-058-8
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">HS код</span>
                <span className="text-black text-[14px] font-medium">
                  3402.11.00
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <Globe color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Происхождение</span>
                <span className="text-black text-[14px] font-medium text-nowrap">
                  Натуральное происхождение
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Источник</span>
                <span className="text-black text-[14px] font-medium">
                  Кокосовое масло
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <Droplet color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Форма</span>
                <span className="text-black text-[14px] font-medium">
                  Прозрачная жидкость
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <Droplet color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Растворимость</span>
                <span className="text-black text-[14px] font-medium">
                  Вода, Глицерин
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <ThermometerSun color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">pH диапазон</span>
                <span className="text-black text-[14px] font-medium">
                  5.0 - 7.0
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <FileText color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Дозировка</span>
                <span className="text-black text-[14px] font-medium">
                  2% - 30%
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg transition-colors">
              <div className="bg-gray-100 rounded-[8px] p-2 flex-shrink-0">
                <Calendar color="gray" size={20} />
              </div>
              <div className="grid ">
                <span className="text-gray-500 text-[12px]">Срок годности</span>
                <span className="text-black text-[14px] font-medium">
                  24 месяца
                </span>
              </div>
            </div>
          </div>

          <div className="border-b mt-4 border-gray-200" />

          <div className="mt-2 grid">
            <span className="text-gray-400  text-[12px]">Сертификаты</span>
            <div className="flex gap-4 mt-1">
              <div className="flex items-center gap-1 rounded-[8px] px-2 border bg-green-50 border-green-500">
                <CircleCheckBig size={12} color="green" />
                <span className="text-green-700 text-[12px]">COSMOS</span>
              </div>
              <div className="flex items-center gap-1 rounded-[8px] px-2 border bg-green-50 border-green-500">
                <CircleCheckBig size={12} color="green" />
                <span className="text-green-700 text-[12px]">ECOCERT</span>
              </div>
              <div className="flex items-center gap-1 rounded-[8px] px-2 border bg-green-50 border-green-500">
                <CircleCheckBig size={12} color="green" />
                <span className="text-green-700 text-[12px]">Halal</span>
              </div>
              <div className="flex items-center gap-1 rounded-[8px] px-2 border bg-green-50 border-green-500">
                <CircleCheckBig size={12} color="green" />
                <span className="text-green-700 text-[12px]">
                  Biodegradable
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PricePanel = () => {

const [isModalOpen, setIsModalOpen] = useState(false);

 const handleSubmit = async (data: ContactFormData) => {
  try {
    const isDownloaded = downloadFormData(data, 'cosmotech-contact');
    
    if (isDownloaded) {
      alert('Форма успешно сохранена в JSON файл!');
    } else {
      alert('Произошла ошибка при сохранении файла');
    }
  } catch (error) {
    console.error('Ошибка:', error);
    alert('Произошла ошибка');
  }
};


  return (
    <div className="w-[415px] border grid p-4 border-gray-300 rounded-2xl">
      <span className="text-black text-[16px] font-bold">Цены и наличие</span>
      <div className=" mt-2">
        <div className="bg-[#EFF6FF] rounded-xl">
          <div className="p-3 grid">
            <div className="flex items-center">
              <span className="text-black text-[30px] font-bold">$18.50 </span>
              <span className="text-gray-400 text-[16px]"> / кг</span>
            </div>
            <span className="text-gray-400 text-[12px]">
              Для объемов 1-4 кг
            </span>
          </div>
        </div>
        <div className="flex mt-4 px-3 items-center justify-between text-black">
          <div className="flex gap-4">
            <span>$</span>
            <span>Объёмные цены</span>
          </div>

          <ChevronDown size={18} color="black" />
        </div>
        <div className="bg-[#F9FAFB] mt-2 rounded-2xl p-3">
          <span className="text-black text-[14px]">
            Рассчитать общую стоимость
          </span>
          <div className="flex gap-4 items-center h-[36px] mt-2 justify-between">
            <input
              type="number"
              className="border border-gray-200 h-[36px] text-black placeholder:text-black rounded-[8px] w-full"
            ></input>
            <div className="bg-white rounded-[8px] py-1.5 px-2.5 items-center justify-center  border border-gray-300">
              <span className="text-gray-500">кг</span>
            </div>
          </div>
          <div className="flex mt-2 justify-between ">
            <span className="text-gray-500">Цена за еденицу:</span>
            <span className="text-black text-[16px]">$18.50/кг</span>
          </div>

          <div className="border-t border-gray-200 mt-2 flex justify-between">
            <span className="text-black mt-2 font-bold text-[14px]">
              Итого:
            </span>
            <span className="text-[18px] mt-3 text-blue-600 font-bold">
              {" "}
              $18.50
            </span>
          </div>
        </div>
        <div className="flex p-2 mt-2 justify-between">
          <span className="text-[14px] text-gray-500">Минимальный заказ</span>
          <span className="text-black text-[16px]">25 кг</span>
        </div>
        <div className="flex justify-between p-2 border-t border-gray-200">
          <span className="text-gray-500 text-[14px]">Срок поставки</span>
          <span className="text-black text-[16px]">2-3 недели</span>
        </div>
        <div className="border-t border-gray-200 p-2 mt-1 flex justify-between">
          <span className="text-gray-500 text-[14px]">Наличие</span>
          <div className="flex gap-2 items-center rounded-[8px] px-2 bg-green-100">
            <CircleCheckBig size={12} color="green" />
            <span className="text-green-700 text-[12px]">В наличии</span>
          </div>
        </div>

        <div className="border-b border-gray-300 mt-4" />

        <div className="grid gap-2 mt-6">
          <button onClick={() => setIsModalOpen(true)}
           className="rounded-[8px] flex gap-4 justify-center items-center py-2 hover:bg-blue-500 text-black hover:text-white border border-gray-300 cursor-pointer">
            <span>$</span>
            <span className="">Запросить цену</span>
          </button>
          <ModalFormPrice 
           isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}/>
          <button className="rounded-[8px] flex gap-4 justify-center items-center py-2 hover:bg-blue-500 text-black hover:text-white border border-gray-300 cursor-pointer">
            <Package size={16} />
            <span className="">Запросить образец</span>
          </button>
          <button className="rounded-[8px] flex gap-4 justify-center items-center py-2 hover:bg-blue-500 text-black hover:text-white border border-gray-300 cursor-pointer">
            <MessageCircle size={16} />
            <span className="">Чат с поставщиком</span>
          </button>
        </div>
      </div>
    </div>
  );
};
