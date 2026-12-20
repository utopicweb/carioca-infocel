
export type Category="Capas"|"Películas"|"Energia"|"Áudio"|"Cabos e adaptadores"|"Suportes";
export type Product={slug:string;name:string;category:Category;price:number;oldPrice?:number;badge?:string;desc:string;icon:string;hue:string;rating:number};
export const categories:Category[]=["Capas","Películas","Energia","Áudio","Cabos e adaptadores","Suportes"];
export const products:Product[]=[
{slug:"capa-magsafe-transparente",name:"Capa magnética transparente",category:"Capas",price:79.9,oldPrice:99.9,badge:"Destaque",desc:"Proteção slim com anel magnético e bordas reforçadas. Produto demonstrativo.",icon:"shield",hue:"from-blue-100 to-cyan-50",rating:4.9},
{slug:"capa-couro-premium",name:"Capa premium textura couro",category:"Capas",price:119.9,desc:"Acabamento sofisticado, toque macio e proteção para o dia a dia. Produto demonstrativo.",icon:"smartphone",hue:"from-slate-200 to-blue-50",rating:4.8},
{slug:"pelicula-vidro-3d",name:"Película de vidro 3D",category:"Películas",price:49.9,oldPrice:69.9,badge:"Mais vendida",desc:"Cobertura ampla, transparência alta e resposta precisa ao toque. Produto demonstrativo.",icon:"layers",hue:"from-cyan-100 to-white",rating:4.9},
{slug:"pelicula-privacidade",name:"Película privacidade",category:"Películas",price:69.9,desc:"Reduz a visão lateral da tela sem perder conforto de uso. Produto demonstrativo.",icon:"eye",hue:"from-indigo-100 to-slate-50",rating:4.7},
{slug:"carregador-turbo-25w",name:"Carregador turbo 25W USB-C",category:"Energia",price:89.9,oldPrice:119.9,badge:"Oferta demo",desc:"Carregamento rápido e compacto para casa, trabalho e viagem. Produto demonstrativo.",icon:"zap",hue:"from-blue-100 to-indigo-50",rating:4.9},
{slug:"power-bank-10000",name:"Power bank 10.000 mAh",category:"Energia",price:149.9,desc:"Energia extra em corpo fino, com indicador de carga. Produto demonstrativo.",icon:"battery",hue:"from-sky-100 to-blue-50",rating:4.8},
{slug:"fone-bluetooth-pro",name:"Fone Bluetooth Pro",category:"Áudio",price:229.9,oldPrice:299.9,badge:"Premium",desc:"Som imersivo, estojo de carga e chamadas nítidas. Produto demonstrativo.",icon:"headphones",hue:"from-blue-200 to-cyan-50",rating:4.9},
{slug:"fone-com-fio-usbc",name:"Fone com fio USB-C",category:"Áudio",price:59.9,desc:"Praticidade sem bateria, com microfone integrado. Produto demonstrativo.",icon:"audio",hue:"from-slate-100 to-sky-50",rating:4.6},
{slug:"cabo-trancado-usbc",name:"Cabo trançado USB-C 1,5 m",category:"Cabos e adaptadores",price:44.9,desc:"Revestimento trançado e conectores reforçados. Produto demonstrativo.",icon:"cable",hue:"from-cyan-100 to-blue-50",rating:4.8},
{slug:"adaptador-usbc-p2",name:"Adaptador USB-C para P2",category:"Cabos e adaptadores",price:39.9,desc:"Conecte seu fone tradicional com áudio limpo. Produto demonstrativo.",icon:"plug",hue:"from-indigo-100 to-white",rating:4.5},
{slug:"suporte-veicular-magnetico",name:"Suporte veicular magnético",category:"Suportes",price:64.9,oldPrice:84.9,desc:"Fixação firme e ajuste rápido para dirigir com segurança. Produto demonstrativo.",icon:"car",hue:"from-blue-100 to-slate-50",rating:4.7},
{slug:"suporte-mesa-articulado",name:"Suporte de mesa articulado",category:"Suportes",price:99.9,desc:"Ângulo ajustável para chamadas, vídeos e trabalho. Produto demonstrativo.",icon:"stand",hue:"from-sky-200 to-white",rating:4.8},
];
export const units=[
{name:"Unidade demonstrativa 01",area:"Rio de Janeiro — endereço a confirmar",note:"Endereço, telefone e horário serão inseridos após confirmação oficial."},
{name:"Unidade demonstrativa 02",area:"Rio de Janeiro — endereço a confirmar",note:"Endereço, telefone e horário serão inseridos após confirmação oficial."},
{name:"Unidade demonstrativa 03",area:"Rio de Janeiro — endereço a confirmar",note:"Endereço, telefone e horário serão inseridos após confirmação oficial."},
];
export const money=(v:number)=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
