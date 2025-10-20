import { IoIosCloseCircle } from "react-icons/io";

const FavoriteItems = ({ favoriteBid, handleItemRemove }) => {
  const { image, title, price, bidsCount, id } = favoriteBid;

  return (
    <>
      <tr >
        <th className="flex gap-4 items-center font-semibold">
          <img className="w-14" src={image} alt="Product" />
          <p>{title}</p>
        </th>
        <th className="font-semibold">
          <p>${price}</p>
        </th>
        <th className="font-semibold">
          <p>Bid:{bidsCount}</p>
        </th>
        <th className="font-semibold">
          <button
            onClick={() => handleItemRemove(id)}
            className="text-2xl text-red-500"
          >
            <IoIosCloseCircle />
          </button>
        </th>
      </tr>
    </>
  );
};

export default FavoriteItems;
