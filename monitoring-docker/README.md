# monitoring-docker

((scalar(up{cluster="Robin", job="cadvisor", server="Arjun"}) + scalar(absent(container_last_seen{image="redis:latest", cluster="Robin", container_label_com_docker_compose_project="docker_compose_with_db"}))) == bool(2)) == bool(1)
