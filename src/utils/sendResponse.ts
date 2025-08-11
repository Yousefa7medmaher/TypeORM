import { Response } from 'express';

export const sendResponse = (res: Response, status: number, data: any) => {
    res.status(status).json(data);
};
