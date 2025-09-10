const data = Object.fromEntries(
  Object.entries({ name, image_src, price, note, menu_group_id }).filter(
    ([, v]) => v !== undefined
  )
);
