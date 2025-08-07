import React from "react";



const productPage = async ({ params }: { params: { jobsId: string } }) => {
  const jobs = await getProductId(params.jobsId);
  return (
    <div>
      <p>here will be jobs id</p>
      {/* <ProductsIdCard {...product} /> */}
    </div>
  );
};
export default productPage;
