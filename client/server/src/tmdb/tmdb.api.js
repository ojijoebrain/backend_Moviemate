import axiosClient  from "../axios/axios.client.js";
import tmdbEndpoints from "./tmdb.endpoints.js";

const tmdbApi = {
    MediaList: async ({mediaType, mediaCategory, page}) => await axiosClient.get(
        tmdbEndpoints.MediaList({mediaType, mediaCategory, page})
    ),
    MediaDetail: async ({mediaType, page}) =>  await axiosClient.get(
        tmdbEndpoints.MediaDetail({mediaType, page})
    ),
    MediaGenres: async ({mediaType}) => await axiosClient.get(
        tmdbEndpoints.MediaGenres({mediaType})
    ),
    MediaCredits: async ({mediaType, mediaId}) => await axiosClient.get(
        tmdbEndpoints.MediaCredits({mediaType, mediaId})
    ),
    MediaVideos: async ({mediaType, mediaCategory, page}) => await axiosClient.get(
        tmdbEndpoints.MediaVideos({mediaType, mediaCategory, page})
    ),
    MediaImages: async ({mediaType, mediaCategory, page}) =>  await axiosClient.get(
        tmdbEndpoints.MediaImages({mediaType, mediaCategory, page})
    ),
    MediaRecommend: async ({mediaType, mediaCategory, page}) => await axiosClient.get(
        tmdbEndpoints.MediaRecommend({mediaType, mediaCategory, page})
    ),
    MediaSearch: async ({mediaType, query, page}) => await axiosClient.get(
        tmdbEndpoints.MediaSearch({mediaType, query, page})
    ),
    personDetail: async({personId}) => await axiosClient .get(
        tmdbEndpoints.personDetail({personId})
    ),
    personMedias: async({personId}) => await axiosClient .get(
        tmdbEndpoints.personMedias({personId})
    ),
};

export default tmdbApi;