import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,d as n,o as r}from"./iframe-BJrxVQN4.js";import{a as i,r as a,s as o,t as s}from"./fixtures-Ci0_mbvy.js";var c,l;function u(){return(u=e((()=>{({expect:c,fn:l}=__STORYBOOK_MODULE_TEST__)})))()}var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{o(),u(),r(),d=n(),f={title:`Components/IframeContent`,component:t,decorators:[e=>(0,d.jsx)(`div`,{style:{width:1e3,maxWidth:`100%`},children:(0,d.jsx)(e,{})})],tags:[`autodocs`],args:{data:s},argTypes:{creditLabel:{control:`text`}},parameters:{docs:{description:{component:`The published iFrame block, in both add-ons: the frame and its caption,
at most as wide as the \`width\` of the block. Each add-on puts it in its
block, which centers it on the page.`}}}},p={play:async({canvas:e})=>{let t=e.getByTitle(`Map of Bonn`);await c(t).toHaveAttribute(`height`,`450`),await c(e.getByText(`The center of Bonn, in Germany.`)).toBeVisible(),await c(e.getByRole(`link`,{name:`OpenStreetMap`})).toBeVisible()}},m={args:{data:{...s,width:`center`}},play:async({canvas:e})=>{await c(e.getByRole(`figure`)).toHaveStyle({maxWidth:`620px`})}},h={args:{data:{...s,width:`full`}}},g={args:{data:{...s,height:`250`}}},_={args:{data:a},play:async({canvas:e})=>{let t=e.getByTitle(`Map of Brasília`);await c(t).toHaveAttribute(`height`,`auto`),await c(t).toHaveStyle({aspectRatio:`1.55`})}},v={args:{data:a,isEditMode:!0},play:async({canvas:e})=>{await c(e.getByTitle(`Map of Brasília`)).toHaveAttribute(`height`,`400`)}},y={args:{data:{src:s.src,title:s.title,width:`wide`,height:`450`}}},b={args:{data:{...s,credit:i},creditLabel:`Crédito`},play:async({canvas:e})=>{await c(e.getByText(/Crédito/)).toBeVisible()}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    // The title of the block names the frame for screen readers.
    const frame = canvas.getByTitle('Map of Bonn');
    await expect(frame).toHaveAttribute('height', '450');
    await expect(canvas.getByText('The center of Bonn, in Germany.')).toBeVisible();
    await expect(canvas.getByRole('link', {
      name: 'OpenStreetMap'
    })).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...MAP_OF_BONN,
      width: 'center'
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('figure')).toHaveStyle({
      maxWidth: '620px'
    });
  }
}`,...m.parameters?.docs?.source},description:{story:"The `width` of the block sets the largest width of the frame: 620px.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...MAP_OF_BONN,
      width: 'full'
    }
  }
}`,...h.parameters?.docs?.source},description:{story:`1440px, or the width of the page when it is narrower.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...MAP_OF_BONN,
      height: '250'
    }
  }
}`,...g.parameters?.docs?.source},description:{story:`A frame of 250px, instead of 450px.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    data: MAP_OF_BRASILIA
  },
  play: async ({
    canvas
  }) => {
    const frame = canvas.getByTitle('Map of Brasília');
    await expect(frame).toHaveAttribute('height', 'auto');
    await expect(frame).toHaveStyle({
      aspectRatio: '1.55'
    });
  }
}`,..._.parameters?.docs?.source},description:{story:`With \`preserveAspectRatio\`, the published frame takes the aspect ratio that
the editor measured, instead of the height of the settings: it grows and
shrinks with the page.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    data: MAP_OF_BRASILIA,
    isEditMode: true
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTitle('Map of Brasília')).toHaveAttribute('height', '400');
  }
}`,...v.parameters?.docs?.source},description:{story:`In the editor, a frame that keeps its aspect ratio has the height of the
settings, so that the editor measures the ratio from it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      src: MAP_OF_BONN.src,
      title: MAP_OF_BONN.title,
      width: 'wide',
      height: '450'
    }
  }
}`,...y.parameters?.docs?.source},description:{story:`The title is the whole caption.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...MAP_OF_BONN,
      credit: OPENSTREETMAP_CREDIT
    },
    creditLabel: 'Crédito'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText(/Crédito/)).toBeVisible();
  }
}`,...b.parameters?.docs?.source},description:{story:`Each add-on translates the label of the credit.`,...b.parameters?.docs?.description}}},x=[`Default`,`CenterWidth`,`FullWidth`,`CustomHeight`,`KeepsAspectRatio`,`KeepsAspectRatioInTheEditor`,`TitleOnly`,`TranslatedCreditLabel`]})))()}S();export{m as CenterWidth,g as CustomHeight,p as Default,h as FullWidth,_ as KeepsAspectRatio,v as KeepsAspectRatioInTheEditor,y as TitleOnly,b as TranslatedCreditLabel,x as __namedExportsOrder,f as default};