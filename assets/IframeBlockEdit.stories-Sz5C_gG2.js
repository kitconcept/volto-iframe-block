import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n,o as r,r as i,s as a,t as o}from"./fixtures-Ci0_mbvy.js";import{a as s,i as c,n as l,o as u,r as d,s as f,t as p}from"./test-D4iV4NK0.js";import{r as m,t as h}from"./IframeBlockEdit-DeoswIyo.js";var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),s(),d(),m(),g={title:`Edit/Blocks/Iframe`,component:h,decorators:[f,u],parameters:{layout:`fullscreen`,docs:{description:{component:`The iFrame block in the page editor. Without a URL, it asks for one, and
checks it against the block's \`validUrls\`. With one, it shows the frame,
under a layer that keeps it from taking the clicks that select the block.
The other fields are in the block's settings.`}}},tags:[`autodocs`],args:{block:`story-block`,data:{"@type":`iframe`},onChangeBlock:l()}},_={play:async({canvas:e})=>{await p(e.getByRole(`textbox`,{name:`URL of the page to embed`})).toBeVisible(),await p(e.getByRole(`button`,{name:`Embed`})).toBeDisabled()}},v={play:async({args:e,canvas:t,userEvent:r})=>{await r.type(t.getByRole(`textbox`,{name:`URL of the page to embed`}),n),await r.click(t.getByRole(`button`,{name:`Embed`})),await p(e.onChangeBlock).toHaveBeenCalledWith(`story-block`,{"@type":`iframe`,src:n})}},y={parameters:{validUrls:r},play:async({args:e,canvas:n,userEvent:r})=>{await r.type(n.getByRole(`textbox`,{name:`URL of the page to embed`}),`${t}{Enter}`),await p(n.getByRole(`alert`)).toHaveTextContent(`This URL is not allowed.`),await p(e.onChangeBlock).not.toHaveBeenCalled()}},b={args:{data:{"@type":`iframe`,...o}},play:async({canvas:e})=>{await p(e.getByTitle(`Map of Bonn`)).toBeVisible()}},x={args:{data:{"@type":`iframe`,...i,calculatedAspectRatio:void 0}},play:async({args:e})=>{await c(()=>p(e.onChangeBlock).toHaveBeenCalledWith(`story-block`,p.objectContaining({calculatedAspectRatio:p.any(Number)})))}},S={args:{data:{"@type":`iframe`,...o,src:t}},parameters:{validUrls:r},play:async({canvas:e})=>{await p(e.getByText(`This URL is not allowed.`)).toBeVisible()}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('textbox', {
      name: 'URL of the page to embed'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Embed'
    })).toBeDisabled();
  }
}`,..._.parameters?.docs?.source},description:{story:`A new block asks for the URL of the page to embed.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('textbox', {
      name: 'URL of the page to embed'
    }), MAP_OF_BONN_URL);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Embed'
    }));
    await expect(args.onChangeBlock).toHaveBeenCalledWith('story-block', {
      '@type': 'iframe',
      src: MAP_OF_BONN_URL
    });
  }
}`,...v.parameters?.docs?.source},description:{story:`<kbd>Enter</kbd>, or **Embed**, saves the URL in the block.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    validUrls: VALID_URLS
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('textbox', {
      name: 'URL of the page to embed'
    }), \`\${NOT_ALLOWED_URL}{Enter}\`);
    await expect(canvas.getByRole('alert')).toHaveTextContent('This URL is not allowed.');
    await expect(args.onChangeBlock).not.toHaveBeenCalled();
  }
}`,...y.parameters?.docs?.source},description:{story:"A URL that `validUrls` doesn't allow isn't saved.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'iframe',
      ...MAP_OF_BONN
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTitle('Map of Bonn')).toBeVisible();
  }
}`,...b.parameters?.docs?.source},description:{story:`The frame, under the layer that takes its clicks.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'iframe',
      ...MAP_OF_BRASILIA,
      calculatedAspectRatio: undefined
    }
  },
  play: async ({
    args
  }) => {
    // The editor measures the frame once it is on the page.
    await waitFor(() => expect(args.onChangeBlock).toHaveBeenCalledWith('story-block', expect.objectContaining({
      calculatedAspectRatio: expect.any(Number)
    })));
  }
}`,...x.parameters?.docs?.source},description:{story:`With **Preserve aspect ratio**, the editor measures the frame, and saves
its ratio for the published frame.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'iframe',
      ...MAP_OF_BONN,
      src: NOT_ALLOWED_URL
    }
  },
  parameters: {
    validUrls: VALID_URLS
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('This URL is not allowed.')).toBeVisible();
  }
}`,...S.parameters?.docs?.source},description:{story:"A saved URL that `validUrls` no longer allows.",...S.parameters?.docs?.description}}},C=[`Empty`,`EmbedAUrl`,`NotAllowedUrl`,`WithUrl`,`KeepsAspectRatio`,`SavedUrlNotAllowed`]})))()}w();export{v as EmbedAUrl,_ as Empty,x as KeepsAspectRatio,y as NotAllowedUrl,S as SavedUrlNotAllowed,b as WithUrl,C as __namedExportsOrder,g as default};