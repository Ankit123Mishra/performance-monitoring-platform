FROM python:3.12.3-slim

WORKDIR /apps/backend

COPY ./backend /apps/backend/

COPY ./entrypoint.sh /apps/backend/entrypoint.sh

COPY ./prometheus/alert-rules.yml /apps/backend/alert-rules.yml

RUN python3 -m venv /opt/venv && \
    /opt/venv/bin/pip install --upgrade pip && \
    /opt/venv/bin/pip install -r requirements.txt && \
    chmod +x /apps/backend/entrypoint.sh && \
    chmod 777 /apps/backend/alert-rules.yml

CMD [ "/apps/backend/entrypoint.sh" ]