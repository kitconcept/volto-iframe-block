import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{d as t}from"./iframe-BJrxVQN4.js";import{F as n,I as r,a as i,o as a}from"./blocks-CKCXh7HJ.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Accessibility`}),`
`,(0,c.jsx)(t.h1,{id:`accessibility`,children:`Accessibility`}),`
`,(0,c.jsxs)(t.p,{children:[`Every story passes the checks of the `,(0,c.jsx)(t.strong,{children:`Accessibility`}),` panel, and the stories' tests fail on any violation: see `,(0,c.jsx)(t.a,{href:`?path=/docs/guides-working-on-this-storybook--docs`,children:`Working on this Storybook`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-frame-needs-a-title`,children:`The frame needs a title`}),`
`,(0,c.jsxs)(t.p,{children:[`A screen reader announces a frame by its title, so WCAG asks for one (`,(0,c.jsx)(t.a,{href:`https://www.w3.org/WAI/WCAG22/Techniques/html/H64`,rel:`nofollow`,children:`technique H64`}),`).
The block's `,(0,c.jsx)(t.strong,{children:`Title`}),` is the frame's `,(0,c.jsx)(t.code,{children:`title`}),`, and the start of the caption.
It isn't required, so a block without a title has an unnamed frame, which the Accessibility panel reports as `,(0,c.jsx)(t.code,{children:`frame-title`}),`: give every iFrame block a title that says what the page shows, such as "Map of Bonn".
All the stories have one.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-caption`,children:`The caption`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`The frame and its caption are a `,(0,c.jsx)(t.code,{children:`figure`}),` and its `,(0,c.jsx)(t.code,{children:`figcaption`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The credit is rich text, after the label `,(0,c.jsx)(t.strong,{children:`Credit`}),`, which each add-on translates: its links are links.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-editor`,children:`The editor`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`In Plone Aurora, the field that asks for the URL is labelled `,(0,c.jsx)(t.strong,{children:`URL of the page to embed`}),`, and `,(0,c.jsx)(t.strong,{children:`Embed`}),`, or `,(0,c.jsx)(`kbd`,{children:`Enter`}),`, saves it. The keys in the field stay in it: the page editor doesn't take them.`]}),`
`,(0,c.jsxs)(t.li,{children:[`A URL that isn't allowed is announced: the message under the field is an `,(0,c.jsx)(t.code,{children:`alert`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`A layer over the frame keeps it from taking the clicks that select the block. The layer is hidden from screen readers.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-embedded-page`,children:`The embedded page`}),`
`,(0,c.jsx)(t.p,{children:`The block can't make the embedded page accessible: its contents are the other site's.
The stories' tests don't check the frames of other sites, such as the maps.`})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),a()})))()}l();export{s as default};