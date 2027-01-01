import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{d as t}from"./iframe-BJrxVQN4.js";import{F as n,I as r,a as i,o as a}from"./blocks-CKCXh7HJ.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Allowed URLs`}),`
`,(0,c.jsx)(t.h1,{id:`allowed-urls`,children:`Allowed URLs`}),`
`,(0,c.jsxs)(t.p,{children:[`An iFrame shows another site inside the page.
A site can limit the pages that editors may embed with the block's `,(0,c.jsx)(t.code,{children:`validUrls`}),`, in the configuration of the block, in both frontends:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-js`,children:`// Volto: in the configuration of a project add-on
config.blocks.blocksConfig.iframe.validUrls = [
  'https://www.openstreetmap.org/export/embed.html?bbox=7.0832%2C50.7247%2C7.1132%2C50.7407&layer=mapnik',
];

// Plone Aurora: in the \`install\` function of a project add-on
config.blocks.blocksConfig.iframe.validUrls = [
  'https://www.openstreetmap.org/export/embed.html?bbox=7.0832%2C50.7247%2C7.1132%2C50.7407&layer=mapnik',
];
`})}),`
`,(0,c.jsx)(t.p,{children:`With an empty list, the default, any URL is allowed.`}),`
`,(0,c.jsx)(t.h2,{id:`how-a-url-is-checked`,children:`How a URL is checked`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`isValidUrl`}),`, in the core, allows a URL when `,(0,c.jsxs)(t.strong,{children:[`one of the `,(0,c.jsx)(t.code,{children:`validUrls`}),` contains the whole URL`]}),`, as the Volto add-on has always checked it.
So list the complete addresses of the pages to embed: a prefix, such as `,(0,c.jsx)(t.code,{children:`https://www.openstreetmap.org/`}),`, doesn't allow the pages under it.`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:(0,c.jsx)(t.code,{children:`validUrls`})}),(0,c.jsx)(t.th,{children:`URL`}),(0,c.jsx)(t.th,{children:`Allowed`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`[]`})}),(0,c.jsx)(t.td,{children:`Any`}),(0,c.jsx)(t.td,{children:`Yes`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`['https://example.org/map?id=1']`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`https://example.org/map?id=1`})}),(0,c.jsx)(t.td,{children:`Yes`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`['https://example.org/map?id=1']`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`https://example.org/map`})}),(0,c.jsx)(t.td,{children:`Yes: the entry contains it`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`['https://example.org/']`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`https://example.org/map?id=1`})}),(0,c.jsx)(t.td,{children:`No`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`what-the-editors-see`,children:`What the editors see`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`In the editor, a URL that isn't allowed isn't saved: Volto shows an error message, and Plone Aurora shows it under the field. See the `,(0,c.jsx)(t.code,{children:`NotAllowedUrl`}),` story of the Aurora add-on.`]}),`
`,(0,c.jsxs)(t.li,{children:[`A block saved before its URL was removed from `,(0,c.jsx)(t.code,{children:`validUrls`}),` shows the same message in the editor, and nothing on the published page. See the `,(0,c.jsx)(t.code,{children:`SavedUrlNotAllowed`}),` story.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The `,(0,c.jsx)(t.code,{children:`AllowedUrl`}),` stories of both add-ons show the maps with a `,(0,c.jsx)(t.code,{children:`validUrls`}),` that lists them.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`The stories set `,(0,c.jsx)(t.code,{children:`validUrls`}),` with their `,(0,c.jsx)(t.code,{children:`validUrls`}),` parameter.`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),a()})))()}l();export{s as default};