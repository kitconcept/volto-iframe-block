import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n}from"./iframe-BJrxVQN4.js";import{o as r,r as i,s as a,t as o}from"./fixtures-Ci0_mbvy.js";import{a as s,o as c,r as l,s as u,t as d}from"./test-D4iV4NK0.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),s(),l(),t(),f={title:`Public/Blocks/Iframe`,component:n,decorators:[u,c],parameters:{layout:`fullscreen`,docs:{description:{component:`The iFrame block on a page: an external page in a frame, with its caption.
The stories have the names and the data of the Volto add-on's.`}}},tags:[`autodocs`],args:{data:{"@type":`iframe`,...o,styles:{blockWidth:`layout`}}}},p=e=>({data:{...f.args.data,...e}}),m={play:async({canvas:e})=>{await d(e.getByTitle(`Map of Bonn`)).toBeVisible(),await d(e.getByText(/Credit/)).toBeVisible(),await d(e.getByRole(`link`,{name:`OpenStreetMap`})).toBeVisible()}},h={args:p({width:`center`})},g={args:p({width:`full`,styles:{blockWidth:`full`}})},_={args:p({height:`250`})},v={args:p(i)},y={args:{data:{"@type":`iframe`,src:o.src,title:o.title,height:`450`,styles:{blockWidth:`layout`}}}},b={parameters:{validUrls:r},play:async({canvas:e})=>{await d(e.getByTitle(`Map of Bonn`)).toBeVisible()}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
    await expect(canvas.getByText(/Credit/)).toBeVisible();
    await expect(canvas.getByRole('link', {
      name: 'OpenStreetMap'
    })).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: withData({
    width: 'center'
  })
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: withData({
    width: 'full',
    styles: {
      blockWidth: 'full'
    }
  })
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: withData({
    height: '250'
  })
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: withData(MAP_OF_BRASILIA)
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'iframe',
      src: MAP_OF_BONN.src,
      title: MAP_OF_BONN.title,
      height: '450',
      styles: {
        blockWidth: 'layout'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    validUrls: VALID_URLS
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
  }
}`,...b.parameters?.docs?.source},description:{story:"The maps are in `validUrls`: the block shows them.",...b.parameters?.docs?.description}}},x=[`Default`,`CenterWidth`,`FullWidth`,`CustomHeight`,`KeepsAspectRatio`,`TitleOnly`,`AllowedUrl`]})))()}S();export{b as AllowedUrl,h as CenterWidth,_ as CustomHeight,m as Default,g as FullWidth,v as KeepsAspectRatio,y as TitleOnly,x as __namedExportsOrder,f as default};