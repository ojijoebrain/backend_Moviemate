import responseHandler from "../handlers/response.handler.js";
import  tmdbApi from "../tmdb/tmdb.api.js";
import userModel from "../models/user.model.js";
import favoriteModel from "../models/favorite.model.js";
import reviewModel from "../models/review.model.js";
import tokenMiddlerware from "../middlewares/middleware.js";

const getList = async (responseHandler, res) => {
    try{
        const {page} = req.query;
        const {mediaType, mediaCategory } = req.params;

        const response = await tmdbApi.MediaList({mediaType, mediaCategory, page });

        return responseHandler.ok(res, response);
    } catch {
        responseHandler.console.error(res);
        
    }
};

const getGeners = async (req, res) => {
    try {
      const { mediaType} = req.params;
      
      const response = await tmdbApi.MediaGenres({mediaType,});

      return responseHandler.ok(res, response);

    } catch {
        responseHandler.error(res);
    }
};

const search = async (req, res) => {
    try {
      const { mediaType} = req.params;
      const { query, page } = req.query;
      
      const response = await tmdbApi.MediaSearch({
        query,
        page,
        mediaType: mediaType === "people" ? "person" :mediaType
    });

      return responseHandler.ok(res, response);

    } catch {
        responseHandler.error(res);
    }
};

const getDetail = async (req, res) => {
    try{
        const{ mediaType, mediaId } = req.params;

        const params = {mediaType, mediaId};

        const media = await tmdbApi.MediaDetail(params);

        media.credits = await tmdbApi.MediaCredits({params});

        const videos = await tmdbApi.MediaVideos(params);

        media.videos = videos;

        const recommend = await tmdbApi.MediaRecommend(params);

        media.recommend = recommend = recommend.results;

        media.images = await tmdbApi.medianImages(params);

        const tokenDecoded = tokenMiddlerware.tokenDecode(req);

        if (tokenDecoded) {
            const user = await userModel.findById(tokenDecoded.data);
            if (user) {
                const isFavorite = await favoriteModel.findOne ({user: user.id, mediaId});
                media.isFavorite = isFavorite !== null
            } 
        }

        media.reviews = await reviewModel.find({ mediaId }) .populate("user").sort("-created");

        responseHandler.ok(res, media);
    } catch {
        responseHandler.error(res);
    }
};

export default { getList, getGeners, search, getDetail };