import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
const h = React.createElement;
const load = name => JSON.parse(readFileSync(new URL('../content/'+name+'.json',import.meta.url),'utf8'));
const b=load('business'), programs=load('programs'), faqs=load('faqs');
export const pages=[['/','Home'],['/programs/','Age groups'],['/about/','Our center'],['/faqs/','FAQs'],['/contact/','Contact']];
const div=(className,...children)=>h('div',{className},...children);
const section=(className,...children)=>h('section',{className},...children);
const p=(...children)=>h('p',null,...children);
const eyebrow=text=>h('span',{className:'eyebrow'},text);
const arrow=()=>h('span',{className:'link-arrow','aria-hidden':true});
const a=(href,label,className)=>h('a',{href,className},label);
const external=(url,label,className)=>h('a',{href:url,className,target:'_blank',rel:'noopener noreferrer'},label,' ',arrow());
function Brand(){return h('img',{className:'brand-logo',src:'/logo.webp',width:1774,height:887,alt:'Village Learning Center'})}
function Nav({path}){return pages.map(([url,label])=>h('a',{href:url,key:url,'aria-current':url===path?'page':undefined},label))}
function Source(){return external(b.source,'Oklahoma Child Care Locator','source')}
function Call(){return h('a',{className:'button',href:'tel:'+b.tel},'Call the center ',arrow())}
export function FacebookLink({url}){
  if (!url) return null;
  try {const parsed=new URL(url);if(parsed.protocol!=='https:'||!['facebook.com','www.facebook.com','m.facebook.com','fb.com','www.fb.com'].includes(parsed.hostname)||parsed.pathname==='/')return null;} catch{return null;}
  return h('a',{className:'facebook',href:url,target:'_blank',rel:'noopener noreferrer','aria-label':b.facebookLabel},
    h('span',{className:'facebook-mark','aria-hidden':true},'f'),
    h('span',{className:'facebook-copy'},h('strong',null,'Facebook'),h('small',null,'Follow the center')),arrow());
}
function Header({path}){return h('header',null,div('wrap header',h('a',{className:'brand',href:'/', 'aria-label':b.name+' home'},h(Brand)),h('nav',{className:'desktop','aria-label':'Main navigation'},h(Nav,{path})),a('tel:'+b.tel,'Call us','header-call'),h('details',{className:'mobile'},h('summary',null,'Menu ',h('span',{'aria-hidden':true},'☰')),h('nav',{'aria-label':'Mobile navigation'},h(Nav,{path}),a('tel:'+b.tel,'Call '+b.phone)))))}
function Footer({path}){return h('footer',null,div('wrap footer',div('',h('a',{className:'brand footer-brand',href:'/', 'aria-label':b.name+' home'},h(Brand)),p('Child care information for families in Claremore, Oklahoma.'),h(FacebookLink,{url:b.facebook})),div('',h('h3',null,'Explore'),h('nav',{'aria-label':'Footer navigation'},h(Nav,{path}))),div('',h('h3',null,'Contact'),p(b.address),a('tel:'+b.tel,b.phone),a('mailto:'+b.email,b.email),h(Source))),div('wrap copyright','© '+new Date().getFullYear()+' '+b.name,h('span',null,'Confirm current details directly with the center.')))}
function Intro({tag,title,description}){return section('subhero',div('wrap',eyebrow(tag),h('h1',null,title),p(description)))}
function AgeIcon({type}){return h('span',{className:'premium-icon '+type,'aria-hidden':true},h('i'),h('i'),h('i'))}
function Ages(){return div('ages',...programs.map(x=>h('article',{className:'age',key:x.name},h(AgeIcon,{type:x.icon}),h('span',{className:'age-label'},x.age),h('h3',null,x.name),p(x.description),a('/contact/','Ask about care'))))}
function CTA(){return section('wrap cta',div('',h('h2',null,'Start with a conversation.'),p('Ask about openings, visits and what to expect.')),h(Call))}
function Home(){return h(React.Fragment,null,
 section('hero',div('wrap hero-grid',div('hero-copy',eyebrow('Child care in Claremore, Oklahoma'),h('h1',null,'It takes a village.',h('br'),h('em',null,'Every child matters.')),p('Explore Village Learning Center and find the information your family needs for each stage of childhood. Connect with us about care and enrollment.'),div('actions',a('/contact/','Ask about enrollment','button'),a('/programs/','Explore age groups','outline')),div('hero-hours',h('span',{className:'status-dot','aria-hidden':true}),h('span',null,'Weekdays · '+b.hours))),
 div('hero-visual',div('hero-photo',h('img',{src:'/learning.webp',alt:'Illustrative photo of children playing together at an outdoor table under a tree',width:1448,height:1086,fetchPriority:'high'})),div('hero-plaque',h('img',{src:'/logo.webp',width:1774,height:887,alt:'Village Learning Center logo'})),h('span',{className:'illustrative'},'Illustrative image')))),
 section('facts',div('wrap fact-grid',div('',h('strong',null,'Infants to school-age'),h('small',null,'State-listed age groups')),div('',h('strong',null,'5-star quality level'),h('small',null,'Oklahoma state program rating')),div('',h('strong',null,'Year-round care'),h('small',null,'Subsidy participation listed')))),
 section('wrap section',div('section-head',div('',eyebrow('Care for every stage'),h('h2',null,'Room to grow.')),p('Explore the age categories listed by Oklahoma Human Services and contact the center to discuss your child’s needs.')),h(Ages)),
 section('community',div('wrap community-grid',div('',h('h2',null,'A part of the Claremore community.'),p('Find Village Learning Center at '+b.address+'. Reach out to discuss enrollment, tuition and current arrangements.'),a('/about/','About our center','textlink')),div('location-card',eyebrow('Visit information'),h('h3',null,b.address),p('Monday–Friday · '+b.hours),external(b.maps,'Get directions','button')))),h(CTA))}
function Programs(){return h(React.Fragment,null,h(Intro,{tag:'Ages & stages',title:'Care for every stage.',description:'Explore the ages listed in the Oklahoma child care directory.'}),section('wrap section',h(Ages),h('p',{className:'note'},'Age categories do not represent a verified curriculum. Ask about current programs and spaces. ',h(Source))),h(CTA))}
const details=items=>h('dl',null,...items.flatMap(([term,desc])=>[h('dt',{key:term+'-term'},term),h('dd',{key:term+'-desc'},desc)]));
function About(){return h(React.Fragment,null,h(Intro,{tag:'Our center',title:'Rooted in Claremore.',description:'Learn more about the center through its public child care record.'}),section('wrap section split',div('',h('h2',null,'Information for families.'),p(b.name+' is listed as a child care center by Oklahoma Human Services. Its public record includes licensing and monitoring information.'),p('Contact the center directly to ask about its staff, activities, daily routines and visit arrangements.'),h(Source)),div('info',h('h2',null,'At a glance'),details([['Address',b.address],['Director (state-listed)',b.director],['License number',b.license],['Listed capacity',b.capacity+' children (not current openings)'],['State quality level',b.quality+' (not a customer review)'],['Care schedule',b.schedule],['Child care subsidy','State-listed participation']]))),h(CTA))}
function FAQs(){return h(React.Fragment,null,h(Intro,{tag:'Family resources',title:'Good questions. Clear answers.',description:'Find helpful information before getting in touch.'}),section('wrap section faq',...faqs.map(x=>h('details',{key:x.q},h('summary',null,x.q),p(x.a))),h('p',{className:'note'},h(Source))),h(CTA))}
const contactItem=(url,label,value,externalLink=false)=>h('a',{href:url,...(externalLink?{target:'_blank',rel:'noopener noreferrer'}:{})},h('small',null,label),value);
function Contact(){return h(React.Fragment,null,h(Intro,{tag:'Contact',title:'Let’s get in touch.',description:'Reach out to the center to discuss care, visits and enrollment.'}),section('wrap section split',div('contact',h('h2',null,'Get in touch.'),contactItem('tel:'+b.tel,'PHONE',b.phone),contactItem('mailto:'+b.email,'EMAIL',b.email),contactItem(b.maps,'LOCATION',b.address,true)),div('info',h('h2',null,'Opening hours'),details([['Monday – Friday',b.hours],['Saturday & Sunday','Closed'],['Care period',b.schedule]]),p('State-listed hours. Confirm holidays, evening care and visit arrangements directly.'),h(Source))))}
const views={'/':Home,'/programs/':Programs,'/about/':About,'/faqs/':FAQs,'/contact/':Contact};
function NotFound(){return h(Intro,{tag:'404',title:'Page not found.',description:'Use the navigation to return to the website.'})}
function App({path}){return h(React.Fragment,null,a('#main','Skip to content','skip'),h(Header,{path}),h('main',{id:'main'},h(views[path]||NotFound)),h(Footer,{path}))}
export function render(path){
 const title=pages.find(x=>x[0]===path)?.[1]||'Page not found';
 return '<!doctype html>'+renderToStaticMarkup(h('html',{lang:'en'},h('head',null,h('meta',{charSet:'utf-8'}),h('meta',{name:'viewport',content:'width=device-width,initial-scale=1'}),h('meta',{name:'robots',content:'noindex,nofollow'}),h('meta',{name:'theme-color',content:'#213f35'}),h('meta',{name:'description',content:title+' | '+b.name+', Claremore, Oklahoma. Child care information for families.'}),h('title',null,title+' | '+b.name),h('link',{rel:'icon',href:'/favicon.png',type:'image/png'}),h('link',{rel:'stylesheet',href:'/styles.css'})),h('body',null,h(App,{path}))));
}
